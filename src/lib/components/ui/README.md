# DaisyUI Component Library for Svelte 5

A comprehensive, production-ready component library built with **Svelte 5**, **DaisyUI**, and **Tailwind CSS**. Inspired by Ant Design's principles with modern Svelte runes for reactivity.

## 📦 Components

### Form Components

- **Button** - Versatile button with multiple variants, sizes, and states
- **Input** - Text input with prefix/suffix support and validation
- **Select** - Dropdown select with options
- **Checkbox** - Checkbox with label support
- **Radio** - Radio button group
- **Toggle** - Toggle switch
- **Textarea** - Multi-line text input

### Layout Components

- **Card** - Container for content with optional title, actions, and image
- **Modal** - Dialog overlay for important interactions
- **Drawer** - Slide-out panel from left or right
- **Divider** - Horizontal or vertical separator
- **Collapse** - Expandable/collapsible content panel

### Data Display

- **Table** - Data table with sorting and pagination support
- **Badge** - Small status indicator
- **Avatar** - User profile image or placeholder
- **Tooltip** - Hover information popup
- **Progress** - Progress bar indicator

### Navigation

- **Tabs** - Tab-based navigation
- **Dropdown** - Dropdown menu
- **Breadcrumb** - Hierarchical navigation trail
- **Pagination** - Page navigation controls

### Feedback

- **Alert** - Contextual feedback messages
- **Loading** - Loading state indicators

## 🚀 Usage

### Installation

The components are already set up in this project. Simply import them:

```svelte
<script lang="ts">
	import { Button, Input, Card, Modal } from '$lib/components/ui';
</script>
```

### Button Examples

```svelte
<!-- Basic button -->
<Button variant="primary">Click me</Button>

<!-- Button with icon -->
<Button variant="success">
	{#snippet icon()}
		<svg>...</svg>
	{/snippet}
	Save
</Button>

<!-- Loading state -->
<Button variant="primary" loading>Processing...</Button>

<!-- Different sizes -->
<Button size="xs">Tiny</Button>
<Button size="sm">Small</Button>
<Button size="md">Medium</Button>
<Button size="lg">Large</Button>
```

### Input Examples

```svelte
<script>
	let email = $state('');
</script>

<Input type="email" label="Email Address" placeholder="you@example.com" bind:value={email} required>
	{#snippet prefix()}
		<svg>...</svg>
	{/snippet}
</Input>

<!-- With error -->
<Input label="Username" error="Username is required" variant="error" />
```

### Card Examples

```svelte
<Card title="My Card" shadow="lg">
	{#snippet children()}
		<p>Card content goes here</p>
	{/snippet}
	{#snippet actions()}
		<Button variant="primary">Action</Button>
	{/snippet}
</Card>
```

### Modal Examples

```svelte
<script>
	let showModal = $state(false);
</script>

<Button onclick={() => (showModal = true)}>Open Modal</Button>

<Modal bind:open={showModal} title="Confirm Action">
	{#snippet children()}
		<p>Are you sure you want to proceed?</p>
	{/snippet}
	{#snippet actions()}
		<Button variant="ghost" onclick={() => (showModal = false)}>Cancel</Button>
		<Button variant="primary" onclick={() => (showModal = false)}>Confirm</Button>
	{/snippet}
</Modal>
```

### Table Examples

```svelte
<script>
	interface User {
		id: number;
		name: string;
		email: string;
	}

	const data: User[] = [
		{ id: 1, name: 'John', email: 'john@example.com' },
		{ id: 2, name: 'Jane', email: 'jane@example.com' }
	];

	const columns = [
		{ key: 'id' as const, title: 'ID', width: '10%' },
		{ key: 'name' as const, title: 'Name', width: '40%' },
		{ key: 'email' as const, title: 'Email', width: '50%' }
	];
</script>

<Table {data} {columns} zebra hoverable />
```

### Alert Examples

```svelte
<Alert type="info">This is an informational message</Alert>

<Alert type="success" dismissible>Operation completed successfully!</Alert>

<Alert type="warning">Please review this carefully</Alert>

<Alert type="error" dismissible>An error occurred</Alert>
```

### Select & Textarea

```svelte
<script>
	let selectedValue = $state('');
	let description = $state('');

	const options = [
		{ label: 'Option 1', value: 'opt1' },
		{ label: 'Option 2', value: 'opt2' }
	];
</script>

<Select label="Choose option" {options} bind:value={selectedValue} />

<Textarea label="Description" bind:value={description} rows={4} placeholder="Enter text..." />
```

### Tabs Example

```svelte
<script>
	let activeTab = $state('tab1');

	const tabs = [
		{
			key: 'tab1',
			label: 'Profile',
			content: () => '<div>Profile content</div>'
		},
		{
			key: 'tab2',
			label: 'Settings',
			content: () => '<div>Settings content</div>'
		}
	];
</script>

<Tabs {tabs} bind:activeKey={activeTab} />
```

### Pagination Example

```svelte
<script>
	let currentPage = $state(1);
</script>

<Pagination bind:currentPage totalPages={10} onpagechange={(page) => console.log('Page:', page)} />
```

## 🎨 Theming

All components use DaisyUI themes configured in `app.css`. The available themes are:

- **light** (default)
- **dark**

To change themes, update your app configuration or use DaisyUI's theme switcher.

## 🎯 Component Props

### Common Props

Most components support these common props:

- `class` - Additional CSS classes
- `variant` - Color variant (primary, secondary, accent, etc.)
- `size` - Size variant (xs, sm, md, lg)
- `disabled` - Disabled state

### Event Handlers

Components use native Svelte event handlers:

- `onclick` - Click events
- `onchange` - Change events
- `oninput` - Input events
- `onsubmit` - Form submit events

## 📱 Demo Pages

Check out the demo pages to see components in action:

- **Landing Page**: `/demo/landing` - Marketing landing page
- **Auth Pages**: `/demo/auth/login`, `/demo/auth/register` - Authentication flows
- **CRM Demo**: `/demo/crm` - Full dashboard with CRUD operations
- **Component Showcase**: `/demo/components` - All components displayed

## 🔧 Customization

All components are built with flexibility in mind. You can:

1. **Override styles** - Pass custom classes via the `class` prop
2. **Extend components** - Create wrapper components
3. **Modify themes** - Update DaisyUI theme variables in `app.css`

## 💡 Best Practices

1. **Use Svelte 5 Runes** - Components use `$state`, `$derived`, `$props`, and `$bindable`
2. **Type Safety** - All components are fully typed with TypeScript
3. **Accessibility** - Components follow ARIA guidelines
4. **Responsive** - All components are mobile-friendly

## 🤝 Contributing

To add new components:

1. Create component in `src/lib/components/ui/`
2. Export from `index.ts`
3. Add examples to component showcase
4. Update this README

## 📝 License

This component library is part of the coaching platform project.

---

Built with ❤️ using Svelte 5, DaisyUI, and Tailwind CSS
