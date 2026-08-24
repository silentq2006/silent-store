const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Create admin user
  const adminPassword = await bcrypt.hash('silentQ1', 12);
  const admin = await prisma.user.upsert({
    where: { email: 'youseefhadaya@gmail.com' },
    update: {},
    create: {
      email: 'youseefhadaya@gmail.com',
      passwordHash: adminPassword,
      fullName: 'Admin User',
      role: 'ADMIN',
    },
  });
  console.log('✅ Admin user created:', admin.email);

  // Create categories
  const categories = [
    {
      name: 'Streaming & Subscriptions',
      slug: 'streaming-subscriptions',
      description: 'Netflix, ChatGPT, and other digital subscriptions',
      icon: '📺',
      color: '#ef4444',
      sortOrder: 1,
    },
    {
      name: 'Gaming & Server Services',
      slug: 'gaming-server-services',
      description: 'Discord boosts, FiveM services, gaming-related digital services',
      icon: '🎮',
      color: '#8b5cf6',
      sortOrder: 2,
    },
    {
      name: 'Windows & PC Services',
      slug: 'windows-pc-services',
      description: 'Windows optimization, PC optimization, configuration services',
      icon: '💻',
      color: '#0ea5e9',
      sortOrder: 3,
    },
    {
      name: 'Discord Services',
      slug: 'discord-services',
      description: 'Discord-related services, server services, account support',
      icon: '💬',
      color: '#5865f2',
      sortOrder: 4,
    },
    {
      name: 'Gaming Accounts & Digital Access',
      slug: 'gaming-accounts',
      description: 'Gaming accounts and digital access products',
      icon: '🎯',
      color: '#10b981',
      sortOrder: 5,
    },
    {
      name: 'Other Digital Goods',
      slug: 'other-digital-goods',
      description: 'Other digital products and services',
      icon: '📦',
      color: '#f59e0b',
      sortOrder: 6,
    },
  ];

  for (const cat of categories) {
    await prisma.category.upsert({
      where: { slug: cat.slug },
      update: {},
      create: cat,
    });
  }
  console.log('✅ Categories created');

  // Get category IDs
  const streamingCat = await prisma.category.findUnique({ where: { slug: 'streaming-subscriptions' } });
  const gamingCat = await prisma.category.findUnique({ where: { slug: 'gaming-server-services' } });
  const windowsCat = await prisma.category.findUnique({ where: { slug: 'windows-pc-services' } });
  const discordCat = await prisma.category.findUnique({ where: { slug: 'discord-services' } });

  // Create sample products
  const products = [
    {
      name: 'Netflix Premium Subscription',
      slug: 'netflix-premium',
      description: 'Get access to Netflix Premium with 4K streaming, 4 screens, and downloads. Instant activation after purchase.',
      shortDescription: 'Netflix Premium - 4K Streaming',
      price: 14.99,
      comparePrice: 19.99,
      categoryId: streamingCat.id,
      productType: 'SUBSCRIPTION',
      deliveryMethod: 'AUTOMATIC',
      instantDelivery: true,
      estimatedFulfillment: 'Instant',
      isFeatured: true,
      subscriptionDurations: JSON.stringify(['30_DAYS', '90_DAYS', '180_DAYS', '365_DAYS']),
      refundEligible: true,
      refundWindow: 7,
      refundPolicy: 'Refund available within 7 days if subscription not activated.',
      supportInfo: 'Contact support for any issues with your subscription.',
    },
    {
      name: 'ChatGPT Plus Subscription',
      slug: 'chatgpt-plus',
      description: 'Access to ChatGPT Plus with GPT-4, faster response times, and priority access. Instant activation.',
      shortDescription: 'ChatGPT Plus - GPT-4 Access',
      price: 24.99,
      categoryId: streamingCat.id,
      productType: 'SUBSCRIPTION',
      deliveryMethod: 'AUTOMATIC',
      instantDelivery: true,
      estimatedFulfillment: 'Instant',
      isFeatured: true,
      subscriptionDurations: JSON.stringify(['30_DAYS', '90_DAYS']),
      refundEligible: true,
      refundWindow: 3,
      refundPolicy: 'Refund available within 3 days if not activated.',
    },
    {
      name: 'Discord Server Boost (3 Months)',
      slug: 'discord-server-boost',
      description: 'Boost your Discord server with 3 months of Level 2 perks. Includes better audio, more emoji slots, and more.',
      shortDescription: 'Discord Server Boost - Level 2',
      price: 9.99,
      categoryId: gamingCat.id,
      productType: 'SERVICE',
      deliveryMethod: 'MANUAL',
      instantDelivery: false,
      estimatedFulfillment: '1-24 hours',
      isFeatured: true,
      serviceRequirements: JSON.stringify({
        fields: [
          { name: 'serverInvite', label: 'Discord Server Invite Link', type: 'text', required: true },
          { name: 'serverId', label: 'Server ID', type: 'text', required: true },
        ]
      }),
      refundEligible: false,
      refundPolicy: 'No refunds after boost is applied.',
    },
    {
      name: 'FiveM Server Setup',
      slug: 'fivem-server-setup',
      description: 'Professional FiveM server setup with custom scripts, configuration, and optimization. Includes 1 week of support.',
      shortDescription: 'FiveM Server Setup & Configuration',
      price: 49.99,
      categoryId: gamingCat.id,
      productType: 'SERVER_SERVICE',
      deliveryMethod: 'MANUAL',
      instantDelivery: false,
      estimatedFulfillment: '1-3 days',
      serviceRequirements: JSON.stringify({
        fields: [
          { name: 'serverType', label: 'Server Type', type: 'select', options: ['Roleplay', 'Freeroam', 'Racing', 'Custom'], required: true },
          { name: 'playerSlots', label: 'Expected Player Slots', type: 'number', required: true },
          { name: 'requirements', label: 'Specific Requirements', type: 'textarea', required: false },
        ]
      }),
      refundEligible: true,
      refundWindow: 14,
      refundPolicy: 'Full refund if work has not started. Partial refund based on progress.',
    },
    {
      name: 'Windows 11 Optimization',
      slug: 'windows-11-optimization',
      description: 'Complete Windows 11 optimization service. Improve performance, reduce latency, optimize for gaming and productivity.',
      shortDescription: 'Windows 11 Performance Optimization',
      price: 29.99,
      categoryId: windowsCat.id,
      productType: 'SERVICE',
      deliveryMethod: 'MANUAL',
      instantDelivery: false,
      estimatedFulfillment: '1-24 hours',
      serviceRequirements: JSON.stringify({
        fields: [
          { name: 'windowsVersion', label: 'Windows Version', type: 'select', options: ['Windows 11 Home', 'Windows 11 Pro', 'Windows 10'], required: true },
          { name: 'useCase', label: 'Primary Use Case', type: 'select', options: ['Gaming', 'Productivity', 'General Use', 'Streaming'], required: true },
          { name: 'issues', label: 'Current Issues', type: 'textarea', required: false },
        ]
      }),
      refundEligible: true,
      refundWindow: 7,
      refundPolicy: 'Full refund if optimization cannot be completed.',
    },
    {
      name: 'Discord Server Setup',
      slug: 'discord-server-setup',
      description: 'Professional Discord server setup with roles, channels, bots, and permissions. Custom design for your community.',
      shortDescription: 'Discord Server Setup & Design',
      price: 19.99,
      categoryId: discordCat.id,
      productType: 'SERVICE',
      deliveryMethod: 'MANUAL',
      instantDelivery: false,
      estimatedFulfillment: '1-2 days',
      serviceRequirements: JSON.stringify({
        fields: [
          { name: 'serverPurpose', label: 'Server Purpose', type: 'text', required: true },
          { name: 'memberCount', label: 'Expected Members', type: 'number', required: true },
          { name: 'features', label: 'Desired Features', type: 'textarea', required: false },
        ]
      }),
      refundEligible: true,
      refundWindow: 7,
      refundPolicy: 'Full refund if work has not started.',
    },
    {
      name: 'Windows 11 Pro License Key',
      slug: 'windows-11-pro-key',
      description: 'Genuine Windows 11 Pro license key. Lifetime activation, instant delivery. Works for fresh installs and upgrades.',
      shortDescription: 'Windows 11 Pro - Lifetime License',
      price: 39.99,
      comparePrice: 199.99,
      categoryId: windowsCat.id,
      productType: 'DIGITAL_KEY',
      deliveryMethod: 'AUTOMATIC',
      instantDelivery: true,
      estimatedFulfillment: 'Instant',
      isFeatured: true,
      refundEligible: true,
      refundWindow: 30,
      refundPolicy: 'Refund within 30 days if key does not work.',
    },
    {
      name: 'Premium Software Bundle',
      slug: 'premium-software-bundle',
      description: 'Collection of premium software tools for productivity and creativity. Includes installation guides and support.',
      shortDescription: 'Premium Software Collection',
      price: 59.99,
      comparePrice: 299.99,
      categoryId: windowsCat.id,
      productType: 'DIGITAL_DOWNLOAD',
      deliveryMethod: 'AUTOMATIC',
      instantDelivery: true,
      estimatedFulfillment: 'Instant',
      instructions: 'Download the bundle and follow the installation guide included.',
      refundEligible: true,
      refundWindow: 14,
      refundPolicy: 'Refund within 14 days if software does not work as described.',
    },
  ];

  for (const prod of products) {
    const existing = await prisma.product.findUnique({ where: { slug: prod.slug } });
    if (!existing) {
      const created = await prisma.product.create({ data: prod });
      // Add badges
      const badges = [];
      if (prod.instantDelivery) badges.push('INSTANT_DELIVERY');
      if (prod.isFeatured) badges.push('BEST_SELLER');
      if (prod.comparePrice) badges.push('SALE');
      badges.push('DIGITAL');
      
      for (const badge of badges) {
        await prisma.productBadge.create({
          data: { productId: created.id, badge },
        });
      }
    }
  }
  console.log('✅ Products created');

  // Create sample keys for Windows 11 Pro
  const windowsProduct = await prisma.product.findUnique({ where: { slug: 'windows-11-pro-key' } });
  if (windowsProduct) {
    const keys = [
      'W269N-WFGWX-YVC9B-4J6C9-T83GX',
      'MH37W-N47XK-V7XM9-C7227-GCQG9',
      'NRG8B-VKK3Q-CXVCJ-9G2XF-6Q84J',
      '9FNHH-K3HBT-3W4TD-6383H-6XYWF',
      '6NMRW-2C8FM-D24W7-TQWMY-CWH2D',
    ];
    for (const key of keys) {
      const existing = await prisma.productKey.findUnique({ where: { keyValue: key } });
      if (!existing) {
        await prisma.productKey.create({
          data: {
            productId: windowsProduct.id,
            keyValue: key,
            status: 'AVAILABLE',
          },
        });
      }
    }
    console.log('✅ Product keys created');
  }

  // Create sample order for customer
  const existingOrder = await prisma.order.findFirst({ where: { userId: customer.id } });
  if (!existingOrder) {
    const order = await prisma.order.create({
      data: {
        orderNumber: 'ORD-20260824-001',
        userId: customer.id,
        status: 'COMPLETED',
        paymentMethod: 'card',
        subtotal: 14.99,
        total: 14.99,
        customerName: customer.fullName,
        customerEmail: customer.email,
        customerDiscord: customer.discordUsername,
        paidAt: new Date(),
        completedAt: new Date(),
        items: {
          create: [{
            productId: (await prisma.product.findUnique({ where: { slug: 'netflix-premium' } })).id,
            productName: 'Netflix Premium Subscription',
            productType: 'SUBSCRIPTION',
            quantity: 1,
            unitPrice: 14.99,
            totalPrice: 14.99,
          }],
        },
      },
    });

    // Create subscription for the order
    const netflixProduct = await prisma.product.findUnique({ where: { slug: 'netflix-premium' } });
    await prisma.subscription.create({
      data: {
        userId: customer.id,
        orderId: order.id,
        productId: netflixProduct.id,
        status: 'ACTIVE',
        duration: '30_DAYS',
        expirationDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
      },
    });
    console.log('✅ Sample order and subscription created');
  }

  // Create settings
  const settings = [
    { key: 'store_name', value: 'Silent Store' },
    { key: 'store_tagline', value: 'Digital Products. Fast Delivery. Reliable Support.' },
    { key: 'store_description', value: 'Browse digital services, subscriptions, server services, software-related services, and other digital products.' },
    { key: 'currency', value: 'EUR' },
    { key: 'currency_symbol', value: '€' },
    { key: 'checkout_digital_notice', value: 'This is a digital purchase. No physical item will be shipped.' },
    { key: 'require_digital_acknowledgement', value: 'true' },
    { key: 'discord_link', value: 'https://discord.gg/Stst' },
    { key: 'support_email', value: 'support@silentstore.com' },
  ];

  for (const setting of settings) {
    await prisma.setting.upsert({
      where: { key: setting.key },
      update: { value: setting.value },
      create: setting,
    });
  }
  console.log('✅ Settings created');

  console.log('🎉 Database seeded successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
