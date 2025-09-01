import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { Prisma, PaymentStatus as PrismaPaymentStatus, OrderStatus as PrismaOrderStatus } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CartService } from '../cart/cart.service';
import { CreateOrderDto, UpdateOrderStatusDto } from './dto/orders.dto';

@Injectable()
export class OrdersService {
  constructor(
    private prisma: PrismaService,
    private cartService: CartService,
  ) { }

  async create(userId: string, createOrderDto: CreateOrderDto) {
    const { shippingAddress, billingAddress, notes } = createOrderDto;

    // Get user's cart
    const cart = await this.cartService.getCart(userId);

    if (cart.itemCount === 0) {
      throw new BadRequestException('Cart is empty');
    }

    // Calculate totals
    const subtotal = cart.total;
    const tax = subtotal * 0.1; // 10% tax
    const shipping = 0; // Free shipping for now
    const total = subtotal + tax + shipping;

    // Generate order number
    const orderNumber = `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;

    // Create order with items
    const order = await this.prisma.order.create({
      data: {
        userId,
        orderNumber,
        status: 'PENDING',
        total,
        subtotal,
        tax,
        shipping,
        paymentStatus: 'PENDING',
        shippingAddress: shippingAddress as unknown as Prisma.InputJsonValue,
        billingAddress: billingAddress as unknown as Prisma.InputJsonValue,
        notes,
        orderItems: {
          create: cart.items.map(item => ({
            productId: item.productId,
            quantity: item.quantity,
            price: Number(item.product.price),
          })),
        },
      },
      include: {
        orderItems: {
          include: {
            product: true,
          },
        },
        user: {
          select: {
            firstName: true,
            lastName: true,
            email: true,
          },
        },
      },
    });

    // Clear cart after order creation
    await this.cartService.clearCart(userId);

    return order;
  }

  async findAll(userId: string, isAdmin: boolean = false) {
    const where = isAdmin ? {} : { userId };

    return this.prisma.order.findMany({
      where,
      include: {
        orderItems: {
          include: {
            product: {
              include: {
                category: true,
              },
            },
          },
        },
        user: {
          select: {
            firstName: true,
            lastName: true,
            email: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: string, userId: string, isAdmin: boolean = false) {
    const where = isAdmin ? { id } : { id, userId };

    const order = await this.prisma.order.findFirst({
      where,
      include: {
        orderItems: {
          include: {
            product: {
              include: {
                category: true,
              },
            },
          },
        },
        user: {
          select: {
            firstName: true,
            lastName: true,
            email: true,
          },
        },
      },
    });

    if (!order) {
      throw new NotFoundException('Order not found');
    }

    return order;
  }

  async updateStatus(id: string, updateOrderStatusDto: UpdateOrderStatusDto, isAdmin: boolean = false) {
    if (!isAdmin) {
      throw new BadRequestException('Only admins can update order status');
    }

    const { status } = updateOrderStatusDto;

    const order = await this.prisma.order.findUnique({
      where: { id },
    });

    if (!order) {
      throw new NotFoundException('Order not found');
    }

    return this.prisma.order.update({
      where: { id },
      data: { status: status as PrismaOrderStatus },
      include: {
        orderItems: {
          include: {
            product: true,
          },
        },
        user: {
          select: {
            firstName: true,
            lastName: true,
            email: true,
          },
        },
      },
    });
  }

  async updatePaymentStatus(id: string, paymentStatus: PrismaPaymentStatus, paymentIntent?: string) {
    const order = await this.prisma.order.findUnique({
      where: { id },
    });

    if (!order) {
      throw new NotFoundException('Order not found');
    }

    return this.prisma.order.update({
      where: { id },
      data: {
        paymentStatus,
        paymentIntent,
      },
    });
  }

  async getOrderStats() {
    const [totalOrders, pendingOrders, completedOrders, totalRevenue] = await Promise.all([
      this.prisma.order.count(),
      this.prisma.order.count({ where: { status: 'PENDING' } }),
      this.prisma.order.count({ where: { status: 'DELIVERED' } }),
      this.prisma.order.aggregate({
        where: { paymentStatus: 'PAID' },
        _sum: { total: true },
      }),
    ]);

    return {
      totalOrders,
      pendingOrders,
      completedOrders,
      totalRevenue: totalRevenue._sum.total || 0,
    };
  }
}
