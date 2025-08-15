# NestJS Demo Project

A demonstration project showcasing NestJS framework capabilities with TypeORM integration, payment management, and various HTTP endpoint patterns.

## 🚀 Project Overview

This project demonstrates core NestJS concepts including:
- RESTful API endpoints
- Dependency injection
- TypeORM database integration
- Entity management
- Different parameter handling (Query, Path, Body)
- MySQL database connectivity

## 📁 Project Structure

```
nest-project/
├── src/
│   ├── app.controller.ts      # Main application controller
│   ├── app.module.ts          # Root application module
│   ├── app.service.ts         # Main application service
│   ├── main.ts               # Application entry point
│   ├── booking/              # Booking module
│   │   ├── booking.controller.ts
│   │   └── booking.service.ts
│   └── payment/              # Payment module
│       ├── dto/
│       │   ├── create-payment.dto.ts
│       │   └── update-payment.dto.ts
│       ├── entities/
│       │   └── payment.entity.ts    # Payment database entity
│       ├── payment.controller.ts    # Payment endpoints
│       ├── payment.module.ts        # Payment module configuration
│       └── payment.service.ts       # Payment business logic
├── test/                     # Test files
├── package.json             # Dependencies and scripts
└── README.md               # Project documentation
```

## 🛠️ Technologies Used

- **NestJS** - Progressive Node.js framework
- **TypeORM** - Object-Relational Mapping library
- **MySQL** - Database management system
- **TypeScript** - Programming language
- **Node.js** - Runtime environment

## 📋 Prerequisites

Before running this project, make sure you have:

- Node.js (v14 or higher)
- npm or yarn
- MySQL server running
- Git

## ⚙️ Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd nest-project
```

2. Install dependencies:
```bash
npm install
```

3. Configure your MySQL database:
   - Create a database named `nestjs_demo`
   - Update database credentials in `app.module.ts` if needed

4. Start the application:
```bash
npm run start:dev
```

The application will be available at `http://localhost:3000`

## 🗄️ Database Configuration

The project uses MySQL with TypeORM. Configuration is in `src/app.module.ts`:

```typescript
TypeOrmModule.forRoot({
  type: 'mysql',
  host: 'localhost',
  port: 3308,
  username: 'root',
  password: '',
  database: 'nestjs_demo',
  entities: [Payment],
  synchronize: true,
})
```

## 📊 Database Entities

### Payment Entity
```typescript
{
  id: number;           // Auto-generated primary key
  amount: number;       // Payment amount
  currency: string;     // Currency code (USD, EUR, etc.)
  status: string;       // Payment status (pending, completed, failed)
}
```

## 🌐 API Endpoints

### App Controller Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Returns hello message |
| GET | `/hello-world` | Returns hello world message |
| POST | `/query-hello?userName=name` | Greets user using query parameter |
| POST | `/path-hello/:userName` | Greets user using path parameter |
| POST | `/create-user` | Creates user with request body |

### Payment Controller Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/payment` | Create new payment |
| GET | `/payment` | Get all payments |
| GET | `/payment/:id` | Get payment by ID |
| PATCH | `/payment/:id` | Update payment |
| DELETE | `/payment/:id` | Delete payment |

## 📝 Example API Usage

### Create Payment
```bash
POST /payment
Content-Type: application/json

{
  "amount": 100.50,
  "currency": "USD",
  "status": "pending"
}
```

### Create User
```bash
POST /create-user
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com"
}
```

### Query Hello
```bash
POST /query-hello?userName=John
```

### Path Hello
```bash
POST /path-hello/John
```

## 🧪 Running Tests

```bash
# Unit tests
npm run test

# e2e tests
npm run test:e2e

# Test coverage
npm run test:cov
```

## 📜 Available Scripts

```bash
npm run start          # Start the application
npm run start:dev      # Start in development mode with hot reload
npm run start:debug    # Start in debug mode
npm run start:prod     # Start in production mode
npm run build          # Build the application
npm run format         # Format code with Prettier
npm run lint           # Lint code with ESLint
```

## 🏗️ Key Features Demonstrated

1. **Dependency Injection**: Services injected into controllers
2. **Parameter Handling**: Query params, path params, and request body
3. **Database Integration**: TypeORM with MySQL
4. **Entity Management**: CRUD operations for Payment entity
5. **Modular Architecture**: Separate modules for different features
6. **DTOs**: Data Transfer Objects for request validation

## 🔧 Troubleshooting

### Database Connection Issues
- Ensure MySQL server is running on port 3308
- Verify database credentials in `app.module.ts`
- Create the `nestjs_demo` database if it doesn't exist

### Common Errors
- **NoConnectionOptionError**: Check database configuration
- **ECONNREFUSED**: Verify MySQL server is running
- **Module not found**: Run `npm install` to install dependencies

## 🚀 Development

To extend this project:

1. Create new modules using NestJS CLI:
```bash
nest generate module <module-name>
nest generate controller <controller-name>
nest generate service <service-name>
```

2. Add new entities in respective module directories
3. Update module imports/exports as needed
4. Add validation using class-validator decorators

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is for demonstration purposes.

## 📞 Support

For questions or issues, please create an issue in the repository.
