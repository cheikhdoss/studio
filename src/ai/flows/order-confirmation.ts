'use server';
/**
 * @fileOverview A flow to handle sending an order confirmation email.
 *
 * - sendOrderConfirmation - A function that simulates sending an email.
 * - OrderConfirmationInput - The input type for the sendOrderConfirmation function.
 * - OrderConfirmationOutput - The return type for the sendOrderConfirmation function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit/zod';
import { Order, OrderItem } from '@/lib/types'; // Assuming types are defined here

const OrderSchema = z.object({
  id: z.string(),
  customerId: z.string(),
  orderDate: z.string(),
  pickup: z.boolean(),
  deliveryAddress: z.string().optional(),
  totalAmount: z.number(),
  status: z.enum(['pending', 'processing', 'completed', 'cancelled']),
  customerInfo: z.object({
      firstName: z.string().optional(),
      lastName: z.string().optional(),
      phone: z.string().optional(),
      address: z.string().optional(),
  }).optional(),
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
    console.log('Simulating sending order confirmation email...');
    console.log('Order Details:', JSON.stringify(input.order, null, 2));
    console.log('Order Items:', JSON.stringify(input.items, null, 2));

    // In a real application, you would integrate with an email service like SendGrid, Nodemailer, etc.
    // For example:
    //
    // import { sendEmail } from '@/lib/email-service';
    // try {
    //   await sendEmail({
    //     to: 'restaurant-owner@example.com',
    //     subject: `New Order Received: ${input.order.id}`,
    //     body: `A new order has been placed. Details: ${JSON.stringify(input, null, 2)}`
    //   });
    //   return { success: true, message: 'Email sent successfully.' };
    // } catch (error) {
    //   console.error("Failed to send email", error);
    //   return { success: false, message: 'Failed to send email.' };
    // }

    return {
      success: true,
      message: 'Email sending simulated successfully. Check server logs.',
    };
  }
);
