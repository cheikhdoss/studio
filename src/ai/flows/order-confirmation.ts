'use server';
/**
 * @fileOverview A flow to handle sending an order confirmation email.
 *
 * - sendOrderConfirmation - A function that sends an email using Resend.
 * - OrderConfirmationInput - The input type for the sendOrderConfirmation function.
 * - OrderConfirmationOutput - The return type for the sendOrderConfirmation function.
 */
import 'dotenv/config';
import { ai } from '@/ai/genkit';
import { z } from 'zod';
import { Order, OrderItem } from '@/lib/types';
import { Resend } from 'resend';

// Initialize Resend with the API key from environment variables
const resend = new Resend(process.env.RESEND_API_KEY);

const OrderSchema = z.object({
  id: z.string(),
  customerId: z.string(),
  orderDate: z.string(),
  pickup: z.boolean(),
  deliveryAddress: z.string().optional(),
  totalAmount: z.number(),
  status: z.enum(['pending', 'processing', 'completed', 'cancelled']),
  customerInfo: z
    .object({
      firstName: z.string().optional(),
      lastName: z.string().optional(),
      phone: z.string().optional(),
      address: z.string().optional(),
    })
    .optional(),
});

const OrderItemSchema = z.object({
  id: z.string(),
  orderId: z.string(),
  menuItemId: z.string(),
  quantity: z.number(),
  unitPrice: z.number(),
});

export const OrderConfirmationInputSchema = z.object({
  order: OrderSchema,
  items: z.array(OrderItemSchema),
});
export type OrderConfirmationInput = z.infer<typeof OrderConfirmationInputSchema>;

export const OrderConfirmationOutputSchema = z.object({
  success: z.boolean(),
  message: z.string(),
});
export type OrderConfirmationOutput = z.infer<typeof OrderConfirmationOutputSchema>;

export async function sendOrderConfirmation(
  input: OrderConfirmationInput
): Promise<OrderConfirmationOutput> {
  return orderConfirmationFlow(input);
}

const orderConfirmationFlow = ai.defineFlow(
  {
    name: 'orderConfirmationFlow',
    inputSchema: OrderConfirmationInputSchema,
    outputSchema: OrderConfirmationOutputSchema,
  },
  async (input) => {
    const restaurantEmail = process.env.RESTAURANT_EMAIL_ADDRESS;
    const { order, items } = input;

    if (!process.env.RESEND_API_KEY) {
      console.warn(
        'RESEND_API_KEY is not set. Skipping email sending and logging to console instead.'
      );
      console.log('Order Details:', JSON.stringify(order, null, 2));
      console.log('Order Items:', JSON.stringify(items, null, 2));
      return {
        success: true,
        message: 'Email sending simulated. API key not found.',
      };
    }

    if (!restaurantEmail) {
        console.error('RESTAURANT_EMAIL_ADDRESS is not set in .env file.');
        return { success: false, message: 'Restaurant email address is not configured.' };
    }

    // Constructing the email body
    const itemsHtml = items.map(item => `<li>${item.quantity}x ${item.menuItemId} - ${(item.unitPrice * item.quantity).toLocaleString('fr-FR')} FCFA</li>`).join('');
    const customerInfoHtml = order.pickup ? '<p><strong>Option:</strong> À emporter</p>' : `
        <p><strong>Option:</strong> Livraison</p>
        <p><strong>Client:</strong> ${order.customerInfo?.firstName} ${order.customerInfo?.lastName}</p>
        <p><strong>Téléphone:</strong> ${order.customerInfo?.phone}</p>
        <p><strong>Adresse:</strong> ${order.customerInfo?.address}</p>
    `;

    try {
      await resend.emails.send({
        from: 'onboarding@resend.dev', // This must be a verified domain in Resend
        to: restaurantEmail,
        subject: `Nouvelle commande reçue: #${order.id.substring(0, 8)}`,
        html: `
          <div style="font-family: Arial, sans-serif; line-height: 1.6;">
            <h2>Nouvelle Commande</h2>
            <p><strong>ID Commande:</strong> ${order.id}</p>
            <p><strong>Date:</strong> ${new Date(order.orderDate).toLocaleString('fr-FR')}</p>
            ${customerInfoHtml}
            <h3>Articles:</h3>
            <ul>${itemsHtml}</ul>
            <hr />
            <p style="font-size: 1.2em; font-weight: bold;">Total: ${order.totalAmount.toLocaleString('fr-FR')} FCFA</p>
          </div>
        `,
      });
      return { success: true, message: 'Email sent successfully.' };
    } catch (error) {
      console.error('Failed to send email:', error);
      return { success: false, message: 'Failed to send email.' };
    }
  }
);
