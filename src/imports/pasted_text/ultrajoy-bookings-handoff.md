Perfect—this is the **final step before development**. I’ll give you a **professional designer handoff spec** for **Ultrajoy Bookings** that a developer can actually build from.

This is structured like what you’d deliver in **Figma + documentation**.

---

# 🧠 ULTRAJOY BOOKINGS — DESIGNER HANDOFF SPEC

---

# 🔷 1. PRODUCT OVERVIEW

**Product:** Ultrajoy Bookings
**Type:** Multi-vendor safari booking platform

**Core Functionality:**

* Travelers search & book services
* Providers (tour guides & hotels) create profiles
* Platform showcases **portfolio-driven profiles**

---

# 🧱 2. DESIGN SYSTEM (FOUNDATION)

---

## 🎨 Colors

```css
Primary: #2F6F4E (Safari Green)
Secondary: #C2A878 (Sand Gold)
Background: #FFFFFF
Text Primary: #1A1A1A
Text Secondary: #6B6B6B
Accent: #E67E22 (CTA Orange)
```

---

## 🔤 Typography

* Headings: **Inter / Poppins (Bold)**
* Body: **Inter / Regular**
* Buttons: Medium weight

---

## 🔘 Buttons

### Primary Button

* Background: Green
* Text: White
* Radius: 8px

### Secondary Button

* Outline style

---

## 🧩 Components

* Cards (providers, experiences)
* Image gallery
* Rating stars
* Date picker
* Form inputs
* Navbar
* Sidebar filters

---

# 🧭 3. INFORMATION ARCHITECTURE

---

## Main Routes

```id="ia1"
/
/search
/provider/:id
/booking/:id
/account
/provider/dashboard
/admin
```

---

# 👤 4. TRAVELER FLOW (UI + BEHAVIOR)

---

## 🏠 HOME PAGE

### Sections:

* Hero + Search bar
* Featured guides
* Popular experiences

### Components:

```id="home_comp"
SearchBar:
- location
- date
- service_type
```

---

## 🔎 SEARCH RESULTS PAGE

### Layout:

* Left: Filters
* Right: Results list

### Provider Card:

```id="prov_card"
image
name
rating
price
short_description
CTA: View Profile
```

---

## 🧑‍💼 PROVIDER PROFILE PAGE

---

### Structure:

```id="profile_layout"
Hero
About
Portfolio
Services
Reviews
Booking Sidebar
```

---

### Booking Sidebar (Sticky)

```id="booking_widget"
date_picker
package_selector
guest_input
price_display
CTA: Book Now
```

---

## 📅 BOOKING FLOW

---

### Stepper UI:

```id="booking_steps"
1. Select Details
2. User Info
3. Payment
4. Confirmation
```

---

### Validation Rules:

* Date required
* Guest count > 0
* Email valid

---

# 🧑‍💼 5. PROVIDER DASHBOARD

---

## 🟢 ONBOARDING FLOW

---

### Step 1: Basic Info

```id="prov_basic"
name
profile_image
location
```

---

### Step 2: Professional Info

```id="prov_prof"
bio
experience_years
certifications
languages
```

---

### Step 3: Portfolio Upload

```id="prov_portfolio"
upload_images (min: 3)
upload_videos (optional)
```

---

### Step 4: Services

```id="prov_services"
title
description
price
duration
```

---

### Step 5: Availability

```id="prov_availability"
calendar
time_slots
```

---

### Step 6: Publish

* Preview page
* Submit for approval

---

## 📊 DASHBOARD FEATURES

* Edit profile
* Manage bookings
* Update availability
* View reviews

---

# 🛡 6. ADMIN PANEL

---

## Features:

* Approve/reject providers
* View all bookings
* Manage users

---

## Provider Status:

```id="status"
pending
approved
rejected
```

---

# 🧱 7. DATABASE MODEL (DEV-READY)

---

## Users Table

```sql
id (PK)
name
email
password
role (traveler/provider/admin)
created_at
```

---

## Providers Table

```sql
id (PK)
user_id (FK)
type (guide/hotel)
bio
location
rating
status
```

---

## Portfolio Table

```sql
id (PK)
provider_id (FK)
media_url
media_type (image/video)
```

---

## Services Table

```sql
id (PK)
provider_id (FK)
title
description
price
duration
```

---

## Bookings Table

```sql
id (PK)
user_id (FK)
provider_id (FK)
service_id (FK)
date
guests
status
total_price
```

---

## Reviews Table

```sql
id (PK)
user_id (FK)
provider_id (FK)
rating
comment
created_at
```

---

# 🔌 8. API ENDPOINTS (ESSENTIAL)

---

## Auth

```
POST /auth/signup  
POST /auth/login  
```

---

## Providers

```
GET /providers  
GET /providers/:id  
POST /providers  
PUT /providers/:id  
```

---

## Portfolio

```
POST /portfolio/upload  
GET /portfolio/:providerId  
```

---

## Services

```
POST /services  
GET /services/:providerId  
```

---

## Bookings

```
POST /bookings  
GET /bookings/:userId  
```

---

## Reviews

```
POST /reviews  
GET /reviews/:providerId  
```

---

# 📱 9. RESPONSIVENESS RULES

---

## Mobile Priority

* Stack layouts vertically
* Sticky booking button at bottom
* Simplified filters (dropdown modal)

---

# ⚠️ 10. EDGE CASES

---

* No search results → show suggestions
* Incomplete provider profile → cannot publish
* Booking conflict → show unavailable message
* Payment failure → retry flow

---

# 🎯 11. SUCCESS CRITERIA

---

* Fast profile load time
* High booking conversion
* High provider onboarding completion
* Strong review engagement

---

# 🚀 FINAL HANDOFF SUMMARY

---

### Core Build Priority:

1. Provider Profiles (MOST IMPORTANT)
2. Search & Discovery
3. Booking Flow
4. Provider Dashboard

---

### Product Logic:

```id="logic"
Profiles drive trust → trust drives bookings → bookings drive revenue
```

---

# 🔥 If you want next level (highly recommended):

I can:

* Create a **Figma file structure (frames + components + auto layout)**
* Design **actual UI screens ready for export**
* Or build a **developer-ready Notion doc / PRD**

Just tell me 👍
