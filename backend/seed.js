const mongoose = require('mongoose');
require('dotenv').config();
const MenuItem = require('./models/MenuItem');
const Order = require('./models/Order');

// Sample Menu Items
const sampleMenuItems = [
  // Appetizers
  {
    name: 'Crispy Spring Rolls',
    description: 'Vegetable spring rolls served with sweet chili sauce',
    category: 'Appetizer',
    price: 199,
    ingredients: ['Cabbage', 'Carrot', 'Spring Roll Wrapper', 'Sweet Chili Sauce'],
    isAvailable: true,
    preparationTime: 15,
    imageUrl: 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=400'
  },
  {
    name: 'Chicken Wings',
    description: 'Spicy buffalo wings with blue cheese dip',
    category: 'Appetizer',
    price: 299,
    ingredients: ['Chicken Wings', 'Buffalo Sauce', 'Blue Cheese', 'Celery'],
    isAvailable: true,
    preparationTime: 20,
    imageUrl: 'https://images.unsplash.com/photo-1608039829572-78524f79c4c7?w=400'
  },
  {
    name: 'Garlic Bread',
    description: 'Toasted bread with garlic butter and herbs',
    category: 'Appetizer',
    price: 149,
    ingredients: ['Bread', 'Garlic', 'Butter', 'Herbs'],
    isAvailable: true,
    preparationTime: 10,
    imageUrl: 'https://images.unsplash.com/photo-1573140401552-3fab0b24f2e6?w=400'
  },
  {
    name: 'Paneer Tikka',
    description: 'Grilled cottage cheese with Indian spices',
    category: 'Appetizer',
    price: 249,
    ingredients: ['Paneer', 'Yogurt', 'Spices', 'Bell Pepper', 'Onion'],
    isAvailable: true,
    preparationTime: 25,
    imageUrl: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=400'
  },

  // Main Course
  {
    name: 'Butter Chicken',
    description: 'Tender chicken in rich tomato-based curry',
    category: 'Main Course',
    price: 399,
    ingredients: ['Chicken', 'Tomato', 'Cream', 'Butter', 'Spices'],
    isAvailable: true,
    preparationTime: 35,
    imageUrl: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400'
  },
  {
    name: 'Margherita Pizza',
    description: 'Classic pizza with tomato sauce, mozzarella, and basil',
    category: 'Main Course',
    price: 349,
    ingredients: ['Pizza Dough', 'Tomato Sauce', 'Mozzarella', 'Basil'],
    isAvailable: true,
    preparationTime: 20,
    imageUrl: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400'
  },
  {
    name: 'Grilled Salmon',
    description: 'Fresh salmon fillet with lemon butter sauce',
    category: 'Main Course',
    price: 599,
    ingredients: ['Salmon', 'Lemon', 'Butter', 'Herbs', 'Vegetables'],
    isAvailable: true,
    preparationTime: 30,
    imageUrl: 'https://images.unsplash.com/photo-1485921325833-c519f76c4927?w=400'
  },
  {
    name: 'Vegetable Biryani',
    description: 'Aromatic rice with mixed vegetables and spices',
    category: 'Main Course',
    price: 299,
    ingredients: ['Basmati Rice', 'Mixed Vegetables', 'Spices', 'Yogurt'],
    isAvailable: true,
    preparationTime: 40,
    imageUrl: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400'
  },
  {
    name: 'Chicken Burger',
    description: 'Juicy chicken patty with lettuce, tomato, and special sauce',
    category: 'Main Course',
    price: 279,
    ingredients: ['Chicken Patty', 'Burger Bun', 'Lettuce', 'Tomato', 'Cheese', 'Sauce'],
    isAvailable: false,
    preparationTime: 15,
    imageUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400'
  },
  {
    name: 'Pasta Alfredo',
    description: 'Creamy pasta with parmesan cheese',
    category: 'Main Course',
    price: 329,
    ingredients: ['Pasta', 'Cream', 'Parmesan', 'Garlic', 'Butter'],
    isAvailable: true,
    preparationTime: 25,
    imageUrl: 'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=400'
  },

  // Desserts
  {
    name: 'Chocolate Lava Cake',
    description: 'Warm chocolate cake with molten center',
    category: 'Dessert',
    price: 199,
    ingredients: ['Chocolate', 'Butter', 'Eggs', 'Flour', 'Sugar'],
    isAvailable: true,
    preparationTime: 20,
    imageUrl: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=400'
  },
  {
    name: 'Tiramisu',
    description: 'Classic Italian coffee-flavored dessert',
    category: 'Dessert',
    price: 229,
    ingredients: ['Ladyfingers', 'Coffee', 'Mascarpone', 'Cocoa Powder'],
    isAvailable: true,
    preparationTime: 15,
    imageUrl: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400'
  },
  {
    name: 'Ice Cream Sundae',
    description: 'Vanilla ice cream with chocolate sauce and nuts',
    category: 'Dessert',
    price: 179,
    ingredients: ['Ice Cream', 'Chocolate Sauce', 'Nuts', 'Whipped Cream', 'Cherry'],
    isAvailable: true,
    preparationTime: 5,
    imageUrl: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400'
  },

  // Beverages
  {
    name: 'Fresh Orange Juice',
    description: 'Freshly squeezed orange juice',
    category: 'Beverage',
    price: 99,
    ingredients: ['Orange'],
    isAvailable: true,
    preparationTime: 5,
    imageUrl: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400'
  },
  {
    name: 'Mango Lassi',
    description: 'Traditional Indian yogurt drink with mango',
    category: 'Beverage',
    price: 119,
    ingredients: ['Yogurt', 'Mango', 'Sugar', 'Cardamom'],
    isAvailable: true,
    preparationTime: 5,
    imageUrl: 'https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?w=400'
  },
  {
    name: 'Cappuccino',
    description: 'Espresso with steamed milk and foam',
    category: 'Beverage',
    price: 149,
    ingredients: ['Coffee', 'Milk'],
    isAvailable: true,
    preparationTime: 5,
    imageUrl: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400'
  }
];

// Function to seed database
async function seedDatabase() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await MenuItem.deleteMany({});
    await Order.deleteMany({});
    console.log('🗑️  Cleared existing data');

    // Insert menu items
    const menuItems = await MenuItem.insertMany(sampleMenuItems);
    console.log(`✅ Inserted ${menuItems.length} menu items`);

    // Create sample orders
    const sampleOrders = [
      {
        items: [
          { menuItem: menuItems[4]._id, quantity: 2, price: menuItems[4].price },
          { menuItem: menuItems[13]._id, quantity: 1, price: menuItems[13].price }
        ],
        customerName: 'Rahul Sharma',
        tableNumber: 5,
        status: 'Delivered'
      },
      {
        items: [
          { menuItem: menuItems[5]._id, quantity: 1, price: menuItems[5].price },
          { menuItem: menuItems[15]._id, quantity: 2, price: menuItems[15].price }
        ],
        customerName: 'Priya Singh',
        tableNumber: 3,
        status: 'Preparing'
      },
      {
        items: [
          { menuItem: menuItems[1]._id, quantity: 1, price: menuItems[1].price },
          { menuItem: menuItems[6]._id, quantity: 1, price: menuItems[6].price },
          { menuItem: menuItems[10]._id, quantity: 1, price: menuItems[10].price }
        ],
        customerName: 'Amit Kumar',
        tableNumber: 7,
        status: 'Ready'
      },
      {
        items: [
          { menuItem: menuItems[7]._id, quantity: 2, price: menuItems[7].price },
          { menuItem: menuItems[14]._id, quantity: 2, price: menuItems[14].price }
        ],
        customerName: 'Sneha Patel',
        tableNumber: 2,
        status: 'Pending'
      },
      {
        items: [
          { menuItem: menuItems[9]._id, quantity: 1, price: menuItems[9].price },
          { menuItem: menuItems[11]._id, quantity: 1, price: menuItems[11].price }
        ],
        customerName: 'Vikram Desai',
        tableNumber: 8,
        status: 'Delivered'
      },
      {
        items: [
          { menuItem: menuItems[0]._id, quantity: 2, price: menuItems[0].price },
          { menuItem: menuItems[3]._id, quantity: 1, price: menuItems[3].price },
          { menuItem: menuItems[13]._id, quantity: 3, price: menuItems[13].price }
        ],
        customerName: 'Anjali Verma',
        tableNumber: 4,
        status: 'Preparing'
      },
      {
        items: [
          { menuItem: menuItems[5]._id, quantity: 2, price: menuItems[5].price },
          { menuItem: menuItems[12]._id, quantity: 2, price: menuItems[12].price }
        ],
        customerName: 'Rohan Malhotra',
        tableNumber: 1,
        status: 'Ready'
      },
      {
        items: [
          { menuItem: menuItems[4]._id, quantity: 1, price: menuItems[4].price },
          { menuItem: menuItems[2]._id, quantity: 2, price: menuItems[2].price },
          { menuItem: menuItems[15]._id, quantity: 1, price: menuItems[15].price }
        ],
        customerName: 'Kavita Reddy',
        tableNumber: 6,
        status: 'Pending'
      },
      {
        items: [
          { menuItem: menuItems[6]._id, quantity: 1, price: menuItems[6].price },
          { menuItem: menuItems[14]._id, quantity: 1, price: menuItems[14].price }
        ],
        customerName: 'Sanjay Gupta',
        tableNumber: 9,
        status: 'Cancelled'
      },
      {
        items: [
          { menuItem: menuItems[7]._id, quantity: 3, price: menuItems[7].price },
          { menuItem: menuItems[11]._id, quantity: 2, price: menuItems[11].price },
          { menuItem: menuItems[13]._id, quantity: 2, price: menuItems[13].price }
        ],
        customerName: 'Neha Kapoor',
        tableNumber: 10,
        status: 'Delivered'
      }
    ];

    // Calculate total amount for each order
    const ordersWithTotal = sampleOrders.map(order => ({
      ...order,
      totalAmount: order.items.reduce((sum, item) => sum + (item.price * item.quantity), 0)
    }));

    const orders = await Order.insertMany(ordersWithTotal);
    console.log(`✅ Inserted ${orders.length} orders`);

    console.log('\n🎉 Database seeded successfully!');
    console.log(`📊 Total Menu Items: ${menuItems.length}`);
    console.log(`📦 Total Orders: ${orders.length}`);

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();