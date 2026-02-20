# Instagram Clone - Modern UI with Tailwind CSS

A production-quality Instagram clone built with React, Vite, and Tailwind CSS featuring a modern design system, smooth animations, and reusable components.

## 🚀 Features

### Design System
- **Consistent Spacing**: 4px base scale (4, 8, 12, 16, 24, 32...)
- **Rounded Corners**: `rounded-xl` and `rounded-2xl` for cards and modals
- **Soft Shadows**: `shadow-sm`, `shadow-md`, `shadow-lg` for depth
- **Typography Hierarchy**: Clean font utilities with proper sizing
- **Visual Consistency**: Unified design language across all pages

### Reusable Components
- **Button**: Multiple variants (primary, secondary, outline, ghost, danger, instagram)
- **Modal**: Animated modal with backdrop blur
- **PostCard**: Full-featured post component with interactions
- **Navbar**: Sticky navigation with responsive design
- **Sidebar**: Desktop navigation sidebar
- **StoryItem**: Story component with gradient borders
- **ProfileHeader**: Complete profile header with stats and tabs
- **Skeleton Loaders**: Loading states for better UX

### Animations & Interactions
- **Smooth Transitions**: `duration-200` and `duration-300` with `ease-in-out`
- **Micro-interactions**:
  - Buttons: `hover:scale-105` and `active:scale-95`
  - Cards: Hover shadow elevation
  - Images: Fade-in on load
  - Modals: Opacity + scale animation
  - Like button: Pop animation
- **Performance**: Transform-based animations only

### UX Enhancements
- Skeleton loaders using `animate-pulse`
- Focus states for accessibility
- Improved spacing and alignment
- Sticky navigation
- Mobile-first responsive design

## 📁 Project Structure

```
instagram-clone/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Button.jsx       # Button component with variants
│   │   ├── Modal.jsx        # Modal component with animations
│   │   ├── Navbar.jsx       # Top navigation bar
│   │   ├── Sidebar.jsx      # Side navigation (desktop)
│   │   ├── PostCard.jsx     # Post card component
│   │   ├── StoryItem.jsx    # Story item component
│   │   ├── ProfileHeader.jsx # Profile header component
│   │   └── Skeleton.jsx     # Loading skeleton components
│   ├── pages/              # Page components
│   │   ├── Feed.jsx         # Main feed page
│   │   ├── Profile.jsx      # User profile page
│   │   └── Explore.jsx      # Explore/discover page
│   ├── data/               # Mock data
│   │   └── mockData.js      # Sample data for development
│   ├── App.jsx              # Main app component with routing
│   ├── main.jsx             # Entry point
│   └── index.css            # Global styles and Tailwind imports
├── index.html               # HTML template
├── package.json             # Dependencies
├── vite.config.js           # Vite configuration
├── tailwind.config.js       # Tailwind CSS configuration
└── postcss.config.js        # PostCSS configuration
```

## 🛠️ Installation

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
```

## 🎨 Design System Details

### Spacing Scale
- Uses Tailwind's default spacing scale (4px base)
- Common values: `p-4` (16px), `p-6` (24px), `p-8` (32px)
- Consistent gaps: `gap-4`, `gap-6`, `space-x-4`, `space-y-6`

### Colors
- Primary: Blue (`blue-500`, `blue-600`)
- Background: Gray-50 (`bg-gray-50`)
- Text: Gray-900 (`text-gray-900`)
- Borders: Gray-200 (`border-gray-200`)
- Instagram Gradient: Custom gradient for branding

### Typography
- Headings: `text-2xl`, `text-3xl` with `font-semibold` or `font-bold`
- Body: `text-sm`, `text-base` with `text-gray-900`
- Labels: `text-xs` with `text-gray-500`

### Shadows
- Cards: `shadow-sm` (default), `shadow-md` (hover)
- Modals: `shadow-lg`
- Buttons: `shadow-sm` with `hover:shadow-md`

## 🎯 Component Usage

### Button
```jsx
<Button variant="primary" size="md" onClick={handleClick}>
  Click Me
</Button>
```

Variants: `primary`, `secondary`, `outline`, `ghost`, `danger`, `instagram`
Sizes: `sm`, `md`, `lg`, `xl`

### Modal
```jsx
<Modal isOpen={isOpen} onClose={handleClose} title="Modal Title" size="md">
  Modal content
</Modal>
```

### PostCard
```jsx
<PostCard 
  post={postData} 
  onLike={handleLike}
  onSave={handleSave}
/>
```

## 📱 Responsive Design

- **Mobile First**: Base styles for mobile, enhanced for larger screens
- **Breakpoints**: 
  - `md:` (768px+) - Tablet and desktop
  - `lg:` (1024px+) - Large desktop
- **Sidebar**: Hidden on mobile, visible on `md:` and up
- **Grid Layouts**: Responsive columns (1 on mobile, 3 on desktop)

## ♿ Accessibility

- Focus states on all interactive elements
- ARIA labels where appropriate
- Keyboard navigation support
- Semantic HTML structure
- Proper heading hierarchy

## 🚀 Further UI Upgrades

### Suggested Enhancements:
1. **Dark Mode**: Add dark mode support with Tailwind's dark mode
2. **Infinite Scroll**: Implement infinite scrolling for feed
3. **Image Optimization**: Add lazy loading and image optimization
4. **Notifications**: Real-time notification system
5. **Search**: Advanced search with autocomplete
6. **Stories**: Full story viewer with navigation
7. **Comments**: Expandable comment section
8. **Direct Messages**: Chat interface
9. **Video Support**: Video posts and stories
10. **Filters**: Image filters and editing tools

## 📝 Notes

- All animations use Tailwind utilities only (no custom CSS)
- Components are fully reusable and composable
- Mock data is provided for development
- Business logic is separated from UI components
- Code follows React best practices

## 🎨 Tailwind Class Patterns

### Common Patterns Used:
- **Cards**: `bg-white rounded-xl border border-gray-200 shadow-sm`
- **Buttons**: `rounded-xl transition-all duration-200`
- **Hover Effects**: `hover:bg-gray-100 hover:shadow-md`
- **Focus States**: `focus:outline-none focus:ring-2 focus:ring-blue-500`
- **Transitions**: `transition-all duration-200 ease-in-out`
- **Animations**: `animate-pulse`, `animate-fade-in`, `animate-scale-in`

## 📄 License

MIT

