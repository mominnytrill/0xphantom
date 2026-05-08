# Admin Dashboard Setup Instructions

## Environment Variables

Create a `.env.local` file in your project root with the following variables:

```env
# Database
DATABASE_URL="your-postgresql-database-url"

# Cloudinary (for image storage)
CLOUDINARY_CLOUD_NAME="your-cloudinary-cloud-name"
CLOUDINARY_API_KEY="your-cloudinary-api-key"
CLOUDINARY_API_SECRET="your-cloudinary-api-secret"

# Admin Authentication
ADMIN_USERNAME="admin"
ADMIN_PASSWORD="your-secure-password"
JWT_SECRET="your-jwt-secret-key"
```

## Database Setup

1. **Install Prisma CLI** (already done)
2. **Generate Prisma Client**:
   ```bash
   npx prisma generate
   ```

3. **Set up PostgreSQL Database**:
   - Use Prisma Cloud: `npx create-db`
   - Or provide your own PostgreSQL database URL

4. **Run Database Migration**:
   ```bash
   npx prisma migrate dev --name init
   ```

## Cloudinary Setup

1. **Create Cloudinary Account**:
   - Sign up at [cloudinary.com](https://cloudinary.com)
   - Get your Cloud Name, API Key, and API Secret from the dashboard

2. **Configure Environment Variables**:
   - Add Cloudinary credentials to your `.env.local` file

## Features Implemented

### ✅ Admin Dashboard (`/admin`)
- **Login Protection**: Middleware-based authentication
- **Messages Management**: View all contact form submissions
- **Gallery Management**: Add/delete artworks with image upload
- **Responsive Design**: Works on all devices

### ✅ Dynamic Gallery (`/gallery`)
- **Database-driven**: Artworks stored in PostgreSQL
- **Cloudinary Integration**: Images stored and optimized
- **Real-time Updates**: Changes in admin reflect immediately

### ✅ Contact Form (`/contact`)
- **Database Storage**: Messages saved to PostgreSQL
- **Form Validation**: Client and server-side validation
- **User Feedback**: Success/error messages

### ✅ Security Features
- **JWT Authentication**: Secure admin login
- **Middleware Protection**: Route-level security
- **HTTP-only Cookies**: Secure token storage
- **Environment Variables**: Sensitive data protection

## API Endpoints

### Authentication
- `POST /api/auth` - Login
- `POST /api/auth/logout` - Logout

### Contact Messages
- `GET /api/contact` - Get all messages
- `POST /api/contact` - Create new message

### Gallery Management
- `GET /api/gallery` - Get all gallery items
- `POST /api/gallery` - Create new gallery item
- `DELETE /api/gallery` - Delete gallery item

### Image Upload
- `POST /api/upload` - Upload image to Cloudinary

## Default Admin Credentials
- Username: `admin`
- Password: Set via `ADMIN_PASSWORD` environment variable

## Usage

1. **Start Development Server**:
   ```bash
   npm run dev
   ```

2. **Access Admin Dashboard**:
   - Navigate to `/admin/login`
   - Login with your admin credentials
   - Manage messages and gallery items

3. **Test Contact Form**:
   - Navigate to `/contact`
   - Submit a test message
   - Check admin dashboard to see the message

4. **Manage Gallery**:
   - Go to admin dashboard
   - Click "Add New Artwork"
   - Upload image and add title
   - View changes on `/gallery`

## Database Schema

### Messages Table
- `id`: String (Primary Key)
- `name`: String
- `email`: String
- `message`: String
- `createdAt`: DateTime
- `updatedAt`: DateTime

### GalleryItems Table
- `id`: String (Primary Key)
- `title`: String
- `imageUrl`: String
- `publicId`: String (Cloudinary)
- `createdAt`: DateTime
- `updatedAt`: DateTime

## Production Deployment

1. **Set Production Environment Variables**
2. **Run Database Migration**: `npx prisma migrate deploy`
3. **Generate Prisma Client**: `npx prisma generate`
4. **Deploy**: Use your preferred hosting platform

## Security Notes

- Change default admin credentials
- Use strong JWT secret
- Enable HTTPS in production
- Regular database backups
- Monitor Cloudinary usage
