'use server';

import { stripe } from '@/lib/stripe';
import type { CartItem } from '@/store/cart-store';
import { redirect } from 'next/navigation';

export const checkoutAction = async (formData: FormData): Promise<void> => {
	const items: CartItem[] = JSON.parse(formData.get('items') as string);

	const line_items = await Promise.all(
		items.map(async (item) => {
			const product = await stripe.products.retrieve(item.id);
			return {
				price: product.default_price as string, // the price ID
				quantity: item.quantity,
			};
		}),
	);

	const session = await stripe.checkout.sessions.create({
		line_items,
		mode: 'payment',
		success_url: `${process.env.NEXT_PUBLIC_BASE_URL}/`,
		cancel_url: `${process.env.NEXT_PUBLIC_BASE_URL}/checkout`,
	});

	redirect(session.url!);
};
