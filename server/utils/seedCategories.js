const Category = require('../models/Category');

const seedCategories = async () => {
  try {
    const existingCategories = await Category.countDocuments();
    
    if (existingCategories === 0) {
      const categories = [
        { name: 'Technology', description: 'Latest tech trends and innovations', color: '#3B82F6' },
        { name: 'Lifestyle', description: 'Life tips and personal experiences', color: '#10B981' },
        { name: 'Travel', description: 'Travel guides and adventures', color: '#F59E0B' },
        { name: 'Food', description: 'Recipes and food experiences', color: '#EF4444' },
        { name: 'Health', description: 'Health and wellness tips', color: '#8B5CF6' },
        { name: 'Business', description: 'Business insights and entrepreneurship', color: '#06B6D4' }
      ];

      await Category.insertMany(categories);
      console.log('Categories seeded successfully');
    }
  } catch (error) {
    console.error('Error seeding categories:', error);
  }
};

module.exports = seedCategories;