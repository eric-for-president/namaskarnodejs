const dbConfig = require("../config/dbConfig");
const { Sequelize, DataTypes } = require("sequelize");

// Sequelize instance creation and DB connection setup
// la sequelize yo config haru lag ani database connect gardey vaneko hae
const sequelize = new Sequelize(
    dbConfig.DB,
    dbConfig.USER,
    dbConfig.PASSWORD,
    {
        host: dbConfig.HOST,
        dialect: dbConfig.dialect,
        operatorsAliases: false,
        port: 3306, // you can change this to your DB port if needed

        pool: {
            max: dbConfig.pool.max,
            min: dbConfig.pool.min,
            acquire: dbConfig.pool.acquire,
            idle: dbConfig.pool.idle,
        },
    }
);

// Test the database connection
sequelize
    .authenticate()
    .then(() => {
        console.log("✅ CONNECTED to database!");
    })
    .catch((err) => {
        console.log("❌ Error: " + err);
    });

// Define db object
const db = {};
db.Sequelize = Sequelize;
db.sequelize = sequelize;

// Importing model files
db.blogs = require("./blogModel.js")(sequelize, DataTypes);
db.users = require("./userModel.js")(sequelize, DataTypes);

// Synchronize database
db.sequelize.sync({ force: false }).then(() => {
    console.log("🔄 Database re-sync done");
});

module.exports = db;
