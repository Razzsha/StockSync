// Sidebar menu. The routes are built from this list too.
export const MENU = [
  { title: 'User Management', icon: 'team', children: [
    { title: 'User Group', path: 'user-group', icon: 'usergroup-add' },
    { title: 'User', path: 'user', icon: 'user' },
    { title: 'Employee', path: 'employee', icon: 'idcard' }
  ] },
  { title: 'Setup', icon: 'setting', children: [
    { title: 'Branch', path: 'branch', icon: 'bank' },
    { title: 'Warehouse', path: 'warehouse', icon: 'home' },
    { title: 'Rack', path: 'rack', icon: 'database' }
  ] },
  { title: 'Parties', icon: 'contacts', children: [
    { title: 'Customer', path: 'customer', icon: 'user' },
    { title: 'Vendor', path: 'vendor', icon: 'shop' }
  ] },
  { title: 'Item', icon: 'appstore', children: [
    { title: 'Category', path: 'category', icon: 'folder' },
    { title: 'Sub Category', path: 'sub-category', icon: 'folder-open' },
    { title: 'Item Group', path: 'item-group', icon: 'cluster' },
    { title: 'Item Sub Group', path: 'item-sub-group', icon: 'partition' },
    { title: 'Attribute', path: 'attribute', icon: 'tags' },
    { title: 'Item', path: 'item', icon: 'inbox' },
    { title: 'Item Opening', path: 'item-opening', icon: 'file-add' }
  ] },
  { title: 'Transactions', icon: 'shopping-cart', children: [
    { title: 'Purchase', path: 'purchase', icon: 'file-text' },
    { title: 'Transfer', path: 'transfer', icon: 'swap' },
    { title: 'Sales', path: 'sales', icon: 'reconciliation' },
    { title: 'Adjustment', path: 'adjustment', icon: 'tool' }
  ] }
];
