import { Component, OnInit, inject, signal } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RouterLink, Router } from '@angular/router';

export interface CartItem {
  id: string;
  title: string;
  instructor: string;
  image: string;
  price: number;
}

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './cart.html',
  styleUrl: './cart.scss'
})
export class CartComponent implements OnInit {
  private titleService = inject(Title);
  private metaService = inject(Meta);
  private fb = inject(FormBuilder);
  private router = inject(Router);

  readonly paymentMethod = signal<'credit' | 'mada' | 'apple'>('mada');
  readonly isSubmitting = signal(false);
  readonly promoCode = signal('');
  readonly discountPercent = signal(0);
  readonly isPaymentSuccess = signal(false);

  readonly cartItems = signal<CartItem[]>([
    {
      id: 'c1',
      title: 'أساسيات إدارة المشاريع الاحترافية (PMP)',
      instructor: 'د. خالد العمري',
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&q=80',
      price: 490
    },
    {
      id: 'c2',
      title: 'التسويق الرقمي وصناعة المحتوى التجاري',
      instructor: 'أ. سارة الأحمد',
      image: 'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=400&q=80',
      price: 720
    }
  ]);

  checkoutForm: FormGroup = this.fb.group({
    fullName: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', [Validators.required, Validators.pattern(/^[0-9+\s-]{8,15}$/)]],
    cardNumber: ['', [Validators.required, Validators.pattern(/^[0-9\s]{16,19}$/)]],
    expiry: ['', [Validators.required, Validators.pattern(/^(0[1-9]|1[0-2])\/([0-9]{2})$/)]],
    cvv: ['', [Validators.required, Validators.pattern(/^[0-9]{3,4}$/)]]
  });

  ngOnInit(): void {
    this.titleService.setTitle('سلة الشراء وإتمام الدفع | أكاديمية الأصالة');
    this.metaService.updateTag({
      name: 'robots',
      content: 'noindex, follow'
    });
  }

  setPaymentMethod(method: 'credit' | 'mada' | 'apple'): void {
    this.paymentMethod.set(method);
  }

  removeItem(id: string): void {
    this.cartItems.update(items => items.filter(item => item.id !== id));
  }

  applyPromo(): void {
    const code = this.promoCode().trim().toUpperCase();
    if (code === 'ASALA10' || code === 'DISCOUNT10') {
      this.discountPercent.set(10);
      alert('تم تطبيق كود الخصم بنجاح! الخصم 10%');
    } else if (code) {
      alert('كود الخصم غير صحيح أو منتهي الصلاحية');
    }
  }

  get subtotal(): number {
    return this.cartItems().reduce((acc, item) => acc + item.price, 0);
  }

  get discountAmount(): number {
    return Math.round((this.subtotal * this.discountPercent()) / 100);
  }

  get vat(): number {
    return Math.round((this.subtotal - this.discountAmount) * 0.15);
  }

  get total(): number {
    return this.subtotal - this.discountAmount + this.vat;
  }

  onSubmitCheckout(): void {
    if (this.cartItems().length === 0) {
      alert('سلة الشراء فارغة!');
      return;
    }

    if (this.paymentMethod() !== 'apple' && this.checkoutForm.invalid) {
      this.checkoutForm.markAllAsTouched();
      return;
    }

    this.isSubmitting.set(true);

    setTimeout(() => {
      this.isSubmitting.set(false);
      this.isPaymentSuccess.set(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 1500);
  }
}
