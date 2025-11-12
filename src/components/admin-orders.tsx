'use server';

import { collectionGroup, getDocs, orderBy, query } from 'firebase/firestore';
import { getSdks, initializeFirebase } from '@/firebase';
import type { Order, OrderWithItems, OrderItem } from '@/lib/types';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from '@/components/ui/badge';
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import { unstable_noStore as noStore } from 'next/cache';

async function getOrders(): Promise<OrderWithItems[]> {
    noStore();
    // Correctly initialize Firebase on the server-side for this server component.
    const { firestore } = initializeFirebase();
    const ordersQuery = query(collectionGroup(firestore, 'orders'), orderBy('orderDate', 'desc'));
    const querySnapshot = await getDocs(ordersQuery);

    const ordersWithItems: OrderWithItems[] = [];

    for (const orderDoc of querySnapshot.docs) {
        const orderData = orderDoc.data() as Order;
        const itemsCollectionRef = collectionGroup(firestore, 'order_items');
        const itemsQuery = query(itemsCollectionRef, (ref) => ref.where('orderId', '==', orderDoc.id));
        const itemsSnapshot = await getDocs(itemsQuery);
        
        const items = itemsSnapshot.docs.map(doc => doc.data() as OrderItem);
        
        ordersWithItems.push({
            ...orderData,
            items: items
        });
    }

    return ordersWithItems;
}


export async function AdminOrders() {
    const orders = await getOrders();

    const getStatusVariant = (status: Order['status']) => {
        switch (status) {
            case 'pending': return 'default';
            case 'processing': return 'secondary';
            case 'completed': return 'outline';
            case 'cancelled': return 'destructive';
            default: return 'default';
        }
    }

    return (
        <div className="w-full">
             <Accordion type="multiple" className="w-full space-y-4">
                {orders.map((order) => (
                    <AccordionItem key={order.id} value={order.id} className="bg-card border rounded-lg">
                        <AccordionTrigger className="p-4 hover:no-underline">
                             <div className="grid grid-cols-5 text-sm font-medium text-left w-full gap-4">
                                <div className="truncate">#{order.id.substring(0, 8)}</div>
                                <div>{new Date(order.orderDate).toLocaleString('fr-FR')}</div>
                                <div>
                                    {order.pickup ? "À emporter" : 
                                    (order.customerInfo?.firstName && order.customerInfo?.lastName ? `${order.customerInfo.firstName} ${order.customerInfo.lastName}`: "Livraison")}
                                </div>
                                <div className="font-bold text-primary">{order.totalAmount.toLocaleString('fr-FR')} FCFA</div>
                                <div>
                                    <Badge variant={getStatusVariant(order.status)}>{order.status}</Badge>
                                </div>
                            </div>
                        </AccordionTrigger>
                        <AccordionContent>
                           <div className="border-t p-4">
                                <h4 className="font-semibold mb-2">Détails de la commande</h4>
                                {order.pickup ? (
                                    <p className="text-muted-foreground">Commande à emporter.</p>
                                ) : (
                                    <div className="text-sm text-muted-foreground">
                                        <p><strong>Client:</strong> {order.customerInfo?.firstName} {order.customerInfo?.lastName}</p>
                                        <p><strong>Téléphone:</strong> {order.customerInfo?.phone}</p>
                                        <p><strong>Adresse:</strong> {order.customerInfo?.address}</p>
                                    </div>
                                )}
                                <h5 className="font-semibold mt-4 mb-2">Articles commandés</h5>
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Article</TableHead>
                                            <TableHead>Quantité</TableHead>
                                            <TableHead>Prix Unitaire</TableHead>
                                            <TableHead className="text-right">Total</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {order.items.map(item => (
                                            <TableRow key={item.id}>
                                                <TableCell>{item.menuItemId}</TableCell>
                                                <TableCell>{item.quantity}</TableCell>
                                                <TableCell>{item.unitPrice.toLocaleString('fr-FR')} FCFA</TableCell>
                                                <TableCell className="text-right">{(item.quantity * item.unitPrice).toLocaleString('fr-FR')} FCFA</TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </div>
                        </AccordionContent>
                    </AccordionItem>
                ))}
             </Accordion>
        </div>
    )
}