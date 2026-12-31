# Digital Heroes – Web Application

A web-based product ordering and management platform for Digital Heroes, built with **Next.js, TypeScript, Tailwind CSS, and Supabase**.

The application allows customers to explore products, configure custom requirements, place orders, upload artwork, review proofs, and track order progress. Administrators can manage orders, review artwork, upload proofs, and update order statuses.

**Live Application:** https://digital-heros-eta.vercel.app/

---

## 1. Technology Stack

| Technology | Purpose |
|---|---|
| Next.js 16 | Frontend framework |
| React & TypeScript | UI development and type safety |
| Tailwind CSS | Styling and responsive layouts |
| Supabase Auth | Customer and admin authentication |
| Supabase PostgreSQL | Database |
| Supabase Storage | Artwork and proof file storage |
| jsPDF | Order confirmation PDF generation |
| PapaParse | CSV export |
| Lucide React | Icons |

---

## 2. Application Modules

### A. Product Catalogue

Customers can browse the available product categories:

- Labels & Stickers
- Race & Event Numbers
- MTB Boards
- Custom Stamps
- Trophies
- Laser-cut Work

Each product has a dedicated configuration page where customers can select available options such as dimensions, material, orientation, and quantity.

The application calculates the estimated price based on the selected configuration, including applicable volume discounts and GST.

### B. Customer Authentication

Customers can:
- Create an account using their name, email, and password.
- Log in using their registered credentials.
- Access their personal dashboard.
- View their order history and order status.

Authentication and session management are handled by Supabase.

### C. Order Creation

**Customer workflow:**

1. Browse the product catalogue.
2. Select a product.
3. Configure product dimensions and other available options.
4. Enter the required quantity.
5. Review the calculated price.
6. Submit the order.
7. View the order in the customer dashboard.

Each order is associated with the authenticated customer's account.

### D. Artwork Upload

After creating an order, the customer can upload the required artwork.

**Workflow:**

1. Open the relevant order.
2. Navigate to the artwork upload page.
3. Select the artwork file (PNG, JPG, or PDF).
4. Upload the file.
5. The file is stored in Supabase Storage.
6. Its details are recorded in the `artworks` database table.
7. The administrator can review the submitted artwork.

### E. Admin Artwork Review

Administrators can access the artwork review section to:

- View submitted artwork.
- Preview or download uploaded files.
- Approve submitted artwork.
- Request artwork revisions.
- Add feedback or notes for the customer.

This allows artwork to be checked before moving forward with proof preparation.

### F. Proof Upload and Customer Approval

Once the artwork is ready for proofing, the administrator can upload a proof.

**Admin workflow:**

1. Open the Admin Dashboard.
2. Navigate to the Proof Upload section.
3. Select the relevant customer order.
4. Upload the proof file.
5. Submit the proof.
6. The proof is stored in Supabase Storage and its details are saved in the `proofs` table.
7. The order status is updated to indicate that a proof is available.

**Customer workflow:**

1. Log in to the customer account.
2. Open the Proofs section.
3. View or download the uploaded proof.
4. Either approve the proof or request changes.
5. If changes are requested, the customer can provide a note explaining the required corrections.
6. If approved, the order moves to the production stage.

### G. Customer Dashboard

The customer dashboard provides access to:

- Total orders.
- Order history.
- Product and order details.
- Order status.
- Order confirmation PDF downloads.
- Artwork upload.
- Proof review and approval.

### H. Admin Dashboard

The admin dashboard provides an overview of customer orders and management functionality.

Administrators can:

- View all customer orders.
- Search and manage orders.
- Track order statuses.
- Update order statuses.
- Review submitted artwork.
- Upload customer proofs.
- Export order information as CSV.

---

## 3. Complete Application Workflow

The overall workflow is:

```text
Customer Visits Website
          |
          v
    Browse Products
          |
          v
 Configure Product
          |
          v
    Create Account
          |
          v
    Place Order
          |
          v
  Order Appears in Dashboard
          |
          v
   Upload Artwork
          |
          v
 Admin Reviews Artwork
          |
     +----+----+
     |         |
     v         v
  Approved   Revision
     |       Requested
     |         |
     |    Customer Updates
     |      Artwork
     |         |
     +----<----+
          |
          v
 Admin Uploads Proof
          |
          v
 Customer Reviews Proof
          |
     +----+----+
     |         |
     v         v
  Approved   Changes
     |       Requested
     |         |
     v         v
 Production  Admin Revises
     |         |
     |<--------+
     |
     v
 Order Completion
```

---

## 4. Order Statuses

The application uses the following order statuses:

| Status | Description |
|---|---|
| Quote | Initial order or quotation stage |
| Order | Order has been created |
| Artwork | Artwork submission or review stage |
| Proof | Proof is available for customer review |
| Production | Customer has approved the proof |
| Completed | Order has been completed |

The administrator can manage order statuses through the Admin Dashboard.

---

## 5. Database Structure

The application uses Supabase PostgreSQL.

### `profiles`

Stores user profile information and account roles.

- `id`
- `full_name`
- `role`
- `created_at`

Roles include:
- `customer`
- `admin`

### `orders`

Stores customer order information.

- `id`
- `user_id`
- `product_name`
- `quantity`
- `width`
- `height`
- `material`
- `orientation`
- `total`
- `status`
- `created_at`

### `artworks`

Stores customer artwork submission details.

- `id`
- `order_id`
- `user_id`
- `file_name`
- `file_path`
- `status`
- `admin_note`
- `created_at`

### `proofs`

Stores proof files uploaded by administrators and customer responses.

- `id`
- `order_id`
- `user_id`
- `file_name`
- `file_path`
- `status`
- `customer_note`
- `created_at`

---

## 6. Storage Structure

Supabase Storage is used for private file storage.

| Bucket | Purpose |
|---|---|
| `artwork` | Customer-uploaded artwork |
| `proofs` | Administrator-uploaded proofs |

Files are stored privately and accessed through authenticated, time-limited signed URLs.

---

## 7. Security and Access Control

The application uses Supabase authentication and Row Level Security (RLS).

- Customers can access their own orders.
- Customers can upload and access their own artwork.
- Customers can view and respond to their own proofs.
- Administrators can access and manage orders.
- Administrators can review customer artwork and upload proofs.
- Storage policies restrict access to authorized files.

Admin access is based on the user's role stored in the `profiles` table.

---

## 8. Local Development Setup

### Prerequisites

- Node.js
- npm
- Supabase account

### Step 1: Clone the Repository

```bash
git clone https://github.com/mohit-ihs-314/digital_heros.git
cd digital_heros
```

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Configure Environment Variables

Create a `.env.local` file in the project root:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_publishable_key
```

Use the credentials from your Supabase project settings. Do not commit environment files or secret keys to GitHub.

### Step 4: Run the Application

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

### Step 5: Create a Production Build

```bash
npm run build
```

---

## 9. Deployment

The application is deployed using Vercel.

**Live URL:** https://digital-heros-eta.vercel.app/

Supabase is used as the backend service for authentication, database management, and file storage.

For deployment, configure the required Supabase environment variables in the Vercel project settings and ensure the production URL is configured in Supabase Authentication URL settings.

---

## 10. Project Objective

The objective of this application is to digitize the custom product ordering process for Digital Heroes.

It provides a centralized platform where customers can configure products, submit artwork, review proofs, and monitor orders, while administrators can manage the complete order lifecycle from a single dashboard.

**Developed as part of the Digital Heroes web application assignment.**