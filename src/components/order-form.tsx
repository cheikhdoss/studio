"use client";

import { useState } from 'react';
import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useCart } from '@/context/cart-context';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Bike, CheckCircle, Package, Loader2 } from 'lucide-react';
import { AlertDialog, AlertDialogAction, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from './ui/alert-dialog';
import { useFirebase } from '@/firebase';
import { addDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { collection, doc, setDoc } from 'firebase/firestore';
import type { Order, OrderItem } from '@/lib/types';
import { v4 as uuidv4 } from 'uuid';
import { sendOrderConfirmation } from '@/ai/flows/order-confirmation';

const orderSchema = z.object({
  deliveryMethod: z.enum(['pickup', 'delivery'], {
    required_error: 'Veuillez choisir une méthode.',
  }),
  lastName: z.string().optional(),
  firstName: z.string().optional(),
  address: z.string().optional(),
  phone: z.string().optional(),
}).superRefine((data, ctx) => {
    if (data.deliveryMethod === 'delivery') {
        if (!data.lastName || data.lastName.length < 2) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                path: ['lastName'],
                message: 'Le nom est requis.',
            });
        }
        if (!data.firstName || data.firstName.length < 2) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                path: ['firstName'],
                message: 'Le prénom est requis.',
            });
        }
        if (!data.address || data.address.length < 5) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                path: ['address'],
                message: "L'adresse est requise.",
            });
        }
        if (!data.phone || !/^[0-9]{9,}$/.test(data.phone)) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                path: ['phone'],
                message: 'Un numéro de téléphone valide est requis.',
            });
        }
    }
});

type OrderFormValues = z.infer<typeof orderSchema>;

export function OrderForm({ onOrderSuccess }: { onOrderSuccess: () => void }) {
  const { cart, cartTotal, clearCart } = useCart();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [submittedDeliveryMethod, setSubmittedDeliveryMethod] = useState<'pickup' | 'delivery' | null>(null);
  const { firestore, user } = useFirebase();

  const form = useForm<OrderFormValues>({
    resolver: zodResolver(orderSchema),
    defaultValues: {
      deliveryMethod: 'pickup',
      lastName: '',
      firstName: '',
      address: '',
      phone: '',
    },
  });

  const deliveryMethod = form.watch('deliveryMethod');

  const handleDeliveryMethodChange = (value: 'pickup' | 'delivery') => {
      form.setValue('deliveryMethod', value);
      if (value === 'pickup') {
          toast({
              title: "Prêt pour le retrait",
              description: "N'oubliez pas de préparer le montant exact de votre commande avant de venir. Merci !",
          });
      }
  }

  async function onSubmit(data: OrderFormValues) {
    if (!firestore || !user) {
        toast({
            variant: "destructive",
            title: "Erreur",
            description: "Impossible de se connecter à la base de données. Veuillez réessayer.",
        });
        return;
    }

    setIsLoading(true);
    setSubmittedDeliveryMethod(data.deliveryMethod);

    const orderId = uuidv4();
    const customerId = user.uid;

    const newOrder: Order = {
        id: orderId,
        customerId: customerId,
        orderDate: new Date().toISOString(),
        pickup: data.deliveryMethod === 'pickup',
        deliveryAddress: data.deliveryMethod === 'delivery' ? data.address : undefined,
        totalAmount: cartTotal,
        status: 'pending',
        customerInfo: data.deliveryMethod === 'delivery' ? {
            firstName: data.firstName,
            lastName: data.lastName,
            phone: data.phone,
            address: data.address,
        } : undefined,
    };
    
    const orderItems: OrderItem[] = cart.map(item => ({
        id: uuidv4(),
        orderId: orderId,
        menuItemId: item.id,
        quantity: item.quantity,
        unitPrice: item.price,
    }));

    try {
        const orderRef = doc(firestore, `customers/${customerId}/orders/${orderId}`);
        await setDoc(orderRef, newOrder);

        const orderItemsCollectionRef = collection(firestore, `customers/${customerId}/orders/${orderId}/order_items`);
        for (const item of orderItems) {
            const itemRef = doc(orderItemsCollectionRef, item.id);
            await setDoc(itemRef, item);
        }
        
        await sendOrderConfirmation({ order: newOrder, items: orderItems });
        
        setIsLoading(false);
        setShowConfirmation(true);

    } catch (error) {
        console.error("Error submitting order: ", error);
        setIsLoading(false);
        toast({
            variant: "destructive",
            title: "Erreur de commande",
            description: "Nous n'avons pas pu enregistrer votre commande. Veuillez réessayer.",
        });
    }
  }
  
  const handleDialogClose = () => {
    setShowConfirmation(false);
    clearCart();
    form.reset();
    onOrderSuccess();
  }

  return (
    <>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="w-full space-y-6">
          <FormField
            control={form.control}
            name="deliveryMethod"
            render={({ field }) => (
              <FormItem className="space-y-3">
                <FormLabel>Option de commande</FormLabel>
                <FormControl>
                  <RadioGroup
                    onValueChange={(value) => handleDeliveryMethodChange(value as 'pickup' | 'delivery')}
                    defaultValue={field.value}
                    className="grid grid-cols-2 gap-4"
                  >
                    <FormItem>
                      <FormControl>
                        <RadioGroupItem value="pickup" id="pickup" className="sr-only" />
                      </FormControl>
                      <FormLabel
                        htmlFor="pickup"
                        className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                      >
                        <Package className="mb-3 h-6 w-6" />
                        À emporter
                      </FormLabel>
                    </FormItem>
                    <FormItem>
                      <FormControl>
                        <RadioGroupItem value="delivery" id="delivery" className="sr-only" />
                      </FormControl>
                      <FormLabel
                        htmlFor="delivery"
                        className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                      >
                        <Bike className="mb-3 h-6 w-6" />
                        Livraison
                      </FormLabel>
                    </FormItem>
                  </RadioGroup>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {deliveryMethod === 'delivery' && (
            <div className="space-y-4">
                 <div className="grid grid-cols-2 gap-4">
                    <FormField
                        control={form.control}
                        name="firstName"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Prénom</FormLabel>
                                <FormControl>
                                    <Input placeholder="Votre prénom" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="lastName"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Nom</FormLabel>
                                <FormControl>
                                    <Input placeholder="Votre nom" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                </div>
                <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Numéro de téléphone</FormLabel>
                            <FormControl>
                                <Input type="tel" placeholder="Votre numéro de téléphone" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="address"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Adresse de livraison</FormLabel>
                            <FormControl>
                                <Input placeholder="Votre adresse complète" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
            </div>
          )}

          <Button type="submit" className="w-full" disabled={isLoading || cart.length === 0}>
            {isLoading ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : null}
            Valider la commande
          </Button>
        </form>
      </Form>
      
      <AlertDialog open={showConfirmation} onOpenChange={setShowConfirmation}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <div className="flex justify-center">
                <CheckCircle className="h-16 w-16 text-green-500" />
            </div>
            <AlertDialogTitle className="text-center">Commande confirmée !</AlertDialogTitle>
            <AlertDialogDescription className="text-center">
              Merci pour votre commande. Nous commençons à la préparer.
              {submittedDeliveryMethod === 'delivery' && " Notre livreur vous appellera pour la livraison."}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction onClick={handleDialogClose} className="w-full">OK</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
