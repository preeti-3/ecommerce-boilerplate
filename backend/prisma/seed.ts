import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
    console.log('🌱 Starting database seed...');

    // Create categories
    const categories = await Promise.all([
        prisma.category.upsert({
            where: { name: 'Electronics' },
            update: {},
            create: {
                name: 'Electronics',
                description: 'Latest electronic gadgets and devices',
                image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400&h=300&fit=crop'
            },
        }),
        prisma.category.upsert({
            where: { name: 'Clothing' },
            update: {},
            create: {
                name: 'Clothing',
                description: 'Fashion and apparel for all ages',
                image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=300&fit=crop'
            },
        }),
        prisma.category.upsert({
            where: { name: 'Home & Garden' },
            update: {},
            create: {
                name: 'Home & Garden',
                description: 'Everything for your home and garden',
                image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop'
            },
        }),
        prisma.category.upsert({
            where: { name: 'Books' },
            update: {},
            create: {
                name: 'Books',
                description: 'Books for all interests and ages',
                image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=300&fit=crop'
            },
        }),
        prisma.category.upsert({
            where: { name: 'Sports' },
            update: {},
            create: {
                name: 'Sports',
                description: 'Sports equipment and activewear',
                image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop'
            },
        }),
    ]);

    console.log('✅ Categories created');

    // Create admin user
    const adminPassword = await bcrypt.hash('admin123', 10);
    const admin = await prisma.user.upsert({
        where: { email: 'admin@example.com' },
        update: {},
        create: {
            email: 'admin@example.com',
            password: adminPassword,
            firstName: 'Admin',
            lastName: 'User',
            role: 'ADMIN',
        },
    });

    // Create sample customer
    const customerPassword = await bcrypt.hash('customer123', 10);
    const customer = await prisma.user.upsert({
        where: { email: 'customer@example.com' },
        update: {},
        create: {
            email: 'customer@example.com',
            password: customerPassword,
            firstName: 'John',
            lastName: 'Doe',
            role: 'CUSTOMER',
        },
    });

    console.log('✅ Users created');

    // Create products
    const products = await Promise.all([
        prisma.product.upsert({
            where: { slug: 'wireless-headphones' },
            update: {},
            create: {
                name: 'Wireless Bluetooth Headphones',
                slug: 'wireless-headphones',
                description: 'High-quality wireless headphones with noise cancellation and long battery life.',
                price: 99.99,
                comparePrice: 129.99,
                images: [
                    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
                    'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=400&h=400&fit=crop'
                ],
                stock: 50,
                categoryId: categories[0].id, // Electronics
            },
        }),
        prisma.product.upsert({
            where: { slug: 'smartphone-x' },
            update: {},
            create: {
                name: 'Smartphone X Pro',
                slug: 'smartphone-x',
                description: 'Latest smartphone with advanced camera system and powerful processor.',
                price: 799.99,
                comparePrice: 899.99,
                images: [
                    'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=400&fit=crop',
                    'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&h=400&fit=crop'
                ],
                stock: 25,
                categoryId: categories[0].id, // Electronics
            },
        }),
        prisma.product.upsert({
            where: { slug: 'cotton-tshirt' },
            update: {},
            create: {
                name: 'Premium Cotton T-Shirt',
                slug: 'cotton-tshirt',
                description: 'Comfortable and durable cotton t-shirt available in multiple colors.',
                price: 24.99,
                comparePrice: 34.99,
                images: [
                    'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop',
                    'https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=400&h=400&fit=crop'
                ],
                stock: 100,
                categoryId: categories[1].id, // Clothing
            },
        }),
        prisma.product.upsert({
            where: { slug: 'denim-jeans' },
            update: {},
            create: {
                name: 'Classic Denim Jeans',
                slug: 'denim-jeans',
                description: 'High-quality denim jeans with perfect fit and durability.',
                price: 59.99,
                comparePrice: 79.99,
                images: [
                    'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=400&fit=crop',
                    'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400&h=400&fit=crop'
                ],
                stock: 75,
                categoryId: categories[1].id, // Clothing
            },
        }),
        prisma.product.upsert({
            where: { slug: 'garden-tools-set' },
            update: {},
            create: {
                name: 'Professional Garden Tools Set',
                slug: 'garden-tools-set',
                description: 'Complete set of professional gardening tools for all your garden needs.',
                price: 89.99,
                comparePrice: 119.99,
                images: [
                    'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=400&h=400&fit=crop',
                    'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=400&fit=crop'
                ],
                stock: 30,
                categoryId: categories[2].id, // Home & Garden
            },
        }),
        prisma.product.upsert({
            where: { slug: 'coffee-table-book' },
            update: {},
            create: {
                name: 'Art & Design Coffee Table Book',
                slug: 'coffee-table-book',
                description: 'Beautiful coffee table book featuring stunning art and design from around the world.',
                price: 45.99,
                comparePrice: 59.99,
                images: [
                    'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&h=400&fit=crop',
                    'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=400&fit=crop'
                ],
                stock: 40,
                categoryId: categories[3].id, // Books
            },
        }),
        prisma.product.upsert({
            where: { slug: 'yoga-mat' },
            update: {},
            create: {
                name: 'Premium Yoga Mat',
                slug: 'yoga-mat',
                description: 'Non-slip yoga mat perfect for yoga, pilates, and fitness activities.',
                price: 34.99,
                comparePrice: 44.99,
                images: [
                    'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=400&fit=crop',
                    'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=400&fit=crop'
                ],
                stock: 60,
                categoryId: categories[4].id, // Sports
            },
        }),
        prisma.product.upsert({
            where: { slug: 'running-shoes' },
            update: {},
            create: {
                name: 'Professional Running Shoes',
                slug: 'running-shoes',
                description: 'Lightweight and comfortable running shoes for professional athletes.',
                price: 129.99,
                comparePrice: 159.99,
                images: [
                    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop',
                    'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400&h=400&fit=crop'
                ],
                stock: 35,
                categoryId: categories[4].id, // Sports
            },
        }),
    ]);

    console.log('✅ Products created');

    // Create some sample reviews
    await Promise.all([
        prisma.review.upsert({
            where: { id: 'review-1' },
            update: {},
            create: {
                id: 'review-1',
                userId: customer.id,
                productId: products[0].id, // Wireless Headphones
                rating: 5,
                comment: 'Excellent sound quality and very comfortable!',
            },
        }),
        prisma.review.upsert({
            where: { id: 'review-2' },
            update: {},
            create: {
                id: 'review-2',
                userId: customer.id,
                productId: products[1].id, // Smartphone
                rating: 4,
                comment: 'Great phone, camera quality is amazing.',
            },
        }),
    ]);

    console.log('✅ Reviews created');

    console.log('🎉 Database seeding completed successfully!');
    console.log('\n📋 Sample Data Summary:');
    console.log(`- Categories: ${categories.length}`);
    console.log(`- Products: ${products.length}`);
    console.log(`- Users: 2 (1 admin, 1 customer)`);
    console.log('\n🔑 Login Credentials:');
    console.log('Admin: admin@example.com / admin123');
    console.log('Customer: customer@example.com / customer123');
}

main()
    .catch((e) => {
        console.error('❌ Error during seeding:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
