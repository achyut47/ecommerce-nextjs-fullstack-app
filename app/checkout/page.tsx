'use client';

import { useCartStore } from '@/store/cart-store';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { checkoutAction } from './checkout-action';

export default function CheckoutPage() {
	const { items, removeItem, addItem, clearCart } = useCartStore();
	const total = items.reduce(
		(acc, item) => acc + item.price * item.quantity,
		0,
	);

	if (total === 0 || items.length === 0) {
		return (
			<div>
				<h1>Your Cart is Empty</h1>
			</div>
		);
	}

	return (
		<div className="container mx-auto px-4 py-8">
			<h1 className="text-3xl font-bold mb-4 text-center">checkout</h1>
			<Card className="max-w-md mx-auto mb-4">
				<CardHeader>
					<CardTitle className="text-xl font-bold">Order Summary</CardTitle>
				</CardHeader>
				<CardContent>
					<ul className="space-y-4">
						{items.map((item, key) => (
							<li key={key} className="flex glex-col gap-2 border-b pb-2">
								<div className="flex justify-between">
									<span className="font-medium pr-2">{item.name}</span>
									<span className="font-semibold">
										${((item.price * item.quantity) / 100).toFixed(2)}
									</span>
								</div>
								<div className="flex items-center gap-2 -pb-6">
									<Button
										onClick={() => removeItem(item.id)}
										variant="outline"
										size="sm"
									>
										-
									</Button>
									<span className="text-lg font-semibold">{item.quantity}</span>
									<Button
										onClick={() => addItem({ ...item, quantity: 1 })}
										variant="outline"
										size="sm"
									>
										+
									</Button>
								</div>
							</li>
						))}
					</ul>
					<div>Total: ${(total / 100).toFixed(2)}</div>
				</CardContent>
			</Card>
			<form action={checkoutAction} className="max-w-md mx-auto">
				<input type="hidden" name="items" value={JSON.stringify(items)} />
				<Button variant={'default'} type="submit" className="w-full">
					Proceed To Payment
				</Button>
			</form>
		</div>
	);
}
