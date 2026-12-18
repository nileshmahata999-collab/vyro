import { useCallback, useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { supabase } from '../lib/supabase'
import {
  ShieldCheck, ShoppingBag, IndianRupee, Users, RefreshCw, Search,
  LogOut, AlertCircle, PackageCheck, Package, Plus, Pencil, Trash2, X,
} from 'lucide-react'

type OrderItem = {
  id: string
  product_name: string
  product_image: string | null
  size: string | null
  quantity: number
  price: number
}
type Order = {
  id: string
  order_number: string
  customer_name: string
  email: string
  phone: string
  address_line: string
  city: string
  state: string
  pincode: string
  subtotal: number
  shipping_charge: number
  total_amount: number
  payment_method: string
  payment_status: string
  order_status: string
  tracking_number: string | null
  courier_name: string | null
  shipped_at: string | null
  delivered_at: string | null
  created_at: string
  order_items: OrderItem[]
}
type Category = { id: string; name: string; slug: string }
type Product = {
  id: string
  name: string
  description: string | null
  price: number
  category_id: string | null
  image_url: string | null
  stock: number
  is_active: boolean
  created_at: string
}
type ProductForm = {
  name: string
  description: string
  price: string
  category_id: string
  image_url: string
  stock: string
  is_active: boolean
}

const ORDER_STATUSES = ['Pending', 'Confirmed', 'Processing', 'Shipped', 'Out for delivery', 'Delivered', 'Cancelled']
const emptyProductForm: ProductForm = {
  name: '', description: '', price: '', category_id: '', image_url: '', stock: '0', is_active: true,
}
const money = (value: number) => new Intl.NumberFormat('en-IN', {
  style: 'currency', currency: 'INR', maximumFractionDigits: 0,
}).format(Number(value || 0))
const statusClass = (status: string) => {
  switch (status) {
    case 'Delivered': return 'bg-emerald-100 text-emerald-700'
    case 'Shipped': return 'bg-blue-100 text-blue-700'
    case 'Out for delivery': return 'bg-indigo-100 text-indigo-700'
    case 'Processing': return 'bg-violet-100 text-violet-700'
    case 'Confirmed': return 'bg-cyan-100 text-cyan-700'
    case 'Cancelled': return 'bg-red-100 text-red-700'
    default: return 'bg-amber-100 text-amber-700'
  }
}

export default function Admin() {
  const [checkingAccess, setCheckingAccess] = useState(true)
  const [isAdmin, setIsAdmin] = useState(false)
  const [activeTab, setActiveTab] = useState<'orders' | 'products'>('orders')
  const [orders, setOrders] = useState<Order[]>([])
  const [products, setProducts] = useState<Product[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(false)
  const [productsLoading, setProductsLoading] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [search, setSearch] = useState('')
  const [productSearch, setProductSearch] = useState('')
  const [updatingId, setUpdatingId] = useState<string | null>(null)
  const [trackingDrafts, setTrackingDrafts] = useState<Record<string, { courier_name: string; tracking_number: string }>>({})
  const [savingTrackingId, setSavingTrackingId] = useState<string | null>(null)
  const [signingOut, setSigningOut] = useState(false)
  const [signOutError, setSignOutError] = useState('')
  const [showProductForm, setShowProductForm] = useState(false)
  const [editingProductId, setEditingProductId] = useState<string | null>(null)
  const [productForm, setProductForm] = useState<ProductForm>(emptyProductForm)
  const [selectedImage, setSelectedImage] = useState<File | null>(null)
  const [savingProduct, setSavingProduct] = useState(false)

  const loadOrders = useCallback(async () => {
    setLoading(true)
    setError('')
    const { data, error: queryError } = await supabase
      .from('orders').select('*, order_items(*)').order('created_at', { ascending: false })
    if (queryError) {
      setError(queryError.message)
      setOrders([])
    } else {
      const loadedOrders = (data ?? []) as Order[]
      setOrders(loadedOrders)
      setTrackingDrafts(Object.fromEntries(loadedOrders.map(order => [order.id, {
        courier_name: order.courier_name ?? '',
        tracking_number: order.tracking_number ?? '',
      }])))
    }
    setLoading(false)
  }, [])

  const loadProducts = useCallback(async () => {
    setProductsLoading(true)
    setError('')
    const [productResult, categoryResult] = await Promise.all([
      supabase.from('products').select('*').order('created_at', { ascending: false }),
      supabase.from('categories').select('id, name, slug').order('name'),
    ])
    if (productResult.error) setError(`Products: ${productResult.error.message}`)
    else setProducts((productResult.data ?? []) as Product[])
    if (categoryResult.error) setError(`Categories: ${categoryResult.error.message}`)
    else setCategories((categoryResult.data ?? []) as Category[])
    setProductsLoading(false)
  }, [])

  useEffect(() => {
    let active = true
    const checkAdmin = async () => {
      const { data: userData, error: userError } = await supabase.auth.getUser()
      if (!active) return
      if (userError || !userData.user) {
        setIsAdmin(false)
        setCheckingAccess(false)
        return
      }
      const { data, error: adminError } = await supabase.rpc('is_admin')
      if (!active) return
      if (adminError) {
        setError(adminError.message)
        setIsAdmin(false)
      } else setIsAdmin(data === true)
      setCheckingAccess(false)
    }
    void checkAdmin()
    return () => { active = false }
  }, [])

  useEffect(() => {
    if (isAdmin) {
      void loadOrders()
      void loadProducts()
    }
  }, [isAdmin, loadOrders, loadProducts])

  const updateStatus = async (orderId: string, newStatus: string) => {
    setUpdatingId(orderId)
    setNotice('')
    setError('')
    const now = new Date().toISOString()
    const timestampFields: { shipped_at?: string; delivered_at?: string } = {}
    if (newStatus === 'Shipped' || newStatus === 'Out for delivery') timestampFields.shipped_at = now
    if (newStatus === 'Delivered') {
      timestampFields.shipped_at = now
      timestampFields.delivered_at = now
    }
    const { error: updateError } = await supabase.from('orders')
      .update({ order_status: newStatus, ...timestampFields, updated_at: now }).eq('id', orderId)
    if (updateError) setError(updateError.message)
    else {
      setOrders(current => current.map(order => order.id === orderId ? {
        ...order,
        order_status: newStatus,
        ...timestampFields,
      } : order))
      setNotice(`Order status updated to ${newStatus}.`)
    }
    setUpdatingId(null)
  }

  const saveTrackingDetails = async (orderId: string) => {
    const draft = trackingDrafts[orderId] ?? { courier_name: '', tracking_number: '' }
    setSavingTrackingId(orderId)
    setNotice('')
    setError('')
    const payload = {
      courier_name: draft.courier_name.trim() || null,
      tracking_number: draft.tracking_number.trim() || null,
      updated_at: new Date().toISOString(),
    }
    const { error: saveError } = await supabase.from('orders').update(payload).eq('id', orderId)
    if (saveError) setError(`Could not save tracking details: ${saveError.message}`)
    else {
      setOrders(current => current.map(order => order.id === orderId ? { ...order, ...payload } : order))
      setNotice('Courier and tracking details saved.')
    }
    setSavingTrackingId(null)
  }

  const handleSignOut = async () => {
    if (signingOut) return
    setSigningOut(true)
    setSignOutError('')
    try {
      const { error: authError } = await supabase.auth.signOut({ scope: 'local' })
      if (authError) throw authError
      window.location.replace('/')
    } catch (err) {
      setSignOutError(err instanceof Error ? err.message : 'Unable to sign out. Please try again.')
      setSigningOut(false)
    }
  }

  const openNewProductForm = () => {
    setEditingProductId(null)
    setProductForm({ ...emptyProductForm, category_id: categories[0]?.id ?? '' })
    setSelectedImage(null)
    setShowProductForm(true)
    setError('')
    setNotice('')
  }
  const openEditProductForm = (product: Product) => {
    setEditingProductId(product.id)
    setProductForm({
      name: product.name,
      description: product.description ?? '',
      price: String(product.price),
      category_id: product.category_id ?? '',
      image_url: product.image_url ?? '',
      stock: String(product.stock ?? 0),
      is_active: product.is_active,
    })
    setSelectedImage(null)
    setShowProductForm(true)
    setError('')
    setNotice('')
  }
  const saveProduct = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')
    setNotice('')
    const price = Number(productForm.price)
    const stock = Number(productForm.stock)
    if (!productForm.name.trim() || !productForm.category_id || !productForm.price.trim()) {
      setError('Please enter the product name, category and price.')
      return
    }
    if (!Number.isFinite(price) || price <= 0 || !Number.isInteger(stock) || stock < 0) {
      setError('Enter a valid price and a whole-number stock value (0 or more).')
      return
    }
    setSavingProduct(true)

    let imageUrl = productForm.image_url.trim() || null

    if (selectedImage) {
      const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif']
      if (!allowedTypes.includes(selectedImage.type)) {
        setError('Choose a JPG, PNG, WEBP or GIF image.')
        setSavingProduct(false)
        return
      }
      if (selectedImage.size > 5 * 1024 * 1024) {
        setError('Image must be 5 MB or smaller.')
        setSavingProduct(false)
        return
      }

      const safeName = selectedImage.name.toLowerCase().replace(/[^a-z0-9.-]/g, '-')
      const imagePath = `products/${Date.now()}-${safeName}`
      const { error: uploadError } = await supabase.storage
        .from('product-images')
        .upload(imagePath, selectedImage, {
          cacheControl: '3600',
          upsert: false,
          contentType: selectedImage.type,
        })

      if (uploadError) {
        setError(`Image upload failed: ${uploadError.message}`)
        setSavingProduct(false)
        return
      }

      const { data: publicUrlData } = supabase.storage
        .from('product-images')
        .getPublicUrl(imagePath)
      imageUrl = publicUrlData.publicUrl
    }

    const payload = {
      name: productForm.name.trim(),
      description: productForm.description.trim() || null,
      price: Math.round(price),
      category_id: productForm.category_id,
      image_url: imageUrl,
      stock,
      is_active: productForm.is_active,
    }
    const result = editingProductId
      ? await supabase.from('products').update(payload).eq('id', editingProductId)
      : await supabase.from('products').insert(payload)
    setSavingProduct(false)
    if (result.error) {
      setError(`Could not save product: ${result.error.message}`)
      return
    }
    setShowProductForm(false)
    setEditingProductId(null)
    setProductForm(emptyProductForm)
    setSelectedImage(null)
    setNotice(editingProductId ? 'Product updated successfully.' : 'Product added successfully.')
    await loadProducts()
  }
  const deleteProduct = async (product: Product) => {
    const confirmed = window.confirm(`Delete “${product.name}”? This cannot be undone.`)
    if (!confirmed) return
    setError('')
    setNotice('')
    const { error: deleteError } = await supabase.from('products').delete().eq('id', product.id)
    if (deleteError) setError(`Could not delete product: ${deleteError.message}`)
    else {
      setProducts(current => current.filter(item => item.id !== product.id))
      setNotice(`${product.name} was deleted.`)
    }
  }

  const filteredOrders = orders.filter(order => {
    const term = search.trim().toLowerCase()
    return !term || [order.order_number, order.customer_name, order.email, order.phone]
      .some(value => String(value ?? '').toLowerCase().includes(term))
  })
  const filteredProducts = products.filter(product => {
    const term = productSearch.trim().toLowerCase()
    return !term || product.name.toLowerCase().includes(term)
  })
  const totalRevenue = orders.filter(order => order.order_status !== 'Cancelled')
    .reduce((sum, order) => sum + Number(order.total_amount || 0), 0)
  const pendingOrders = orders.filter(order => order.order_status === 'Pending').length
  const customers = new Set(orders.map(order => order.email.toLowerCase())).size

  if (checkingAccess) return <div className="min-h-screen grid place-items-center bg-neutral-950 text-white">Checking admin access...</div>
  if (!isAdmin) {
    return <div className="min-h-screen grid place-items-center bg-neutral-950 px-5 text-white"><div className="max-w-md text-center">
      <ShieldCheck className="mx-auto mb-5 h-12 w-12 text-amber-400" />
      <h1 className="text-2xl font-semibold">Admin access required</h1>
      <p className="mt-3 text-sm text-neutral-400">Sign in with the VYRO administrator account to open this dashboard.</p>
      {error && <p className="mt-4 text-sm text-red-400">{error}</p>}
      {signOutError && <p className="mt-4 text-sm text-red-400">{signOutError}</p>}
      <button type="button" onClick={() => void handleSignOut()} disabled={signingOut} className="mt-6 rounded-full border border-neutral-700 px-5 py-2 text-sm hover:bg-neutral-800 disabled:opacity-50">{signingOut ? 'Signing out...' : 'Sign out and return to store'}</button>
    </div></div>
  }

  return <div className="min-h-screen bg-neutral-100 text-neutral-900">
    <header className="bg-neutral-950 text-white"><div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 md:px-8">
      <div><p className="text-xl font-black tracking-[0.2em]">VYRO<span className="text-amber-400">.</span></p><p className="mt-1 text-[10px] uppercase tracking-[0.25em] text-neutral-400">Administration</p></div>
      <div className="flex items-center gap-3"><span className="hidden items-center gap-2 text-xs text-neutral-300 sm:flex"><ShieldCheck size={15} className="text-emerald-400" /> Admin access</span>
        <button type="button" onClick={() => void handleSignOut()} disabled={signingOut} className="flex items-center gap-2 rounded-full border border-neutral-700 px-4 py-2 text-xs hover:bg-neutral-800 disabled:opacity-50"><LogOut size={14} />{signingOut ? 'Signing out...' : 'Sign out'}</button>
      </div>
    </div></header>

    <main className="mx-auto max-w-7xl px-5 py-8 md:px-8">
      <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500">Store control center</p><h1 className="mt-2 text-3xl font-semibold tracking-tight">Dashboard</h1><p className="mt-1 text-sm text-neutral-500">Manage VYRO orders and catalogue.</p>
      </div><button onClick={() => { if (activeTab === 'orders') void loadOrders(); else void loadProducts() }} disabled={loading || productsLoading} className="flex items-center justify-center gap-2 rounded-full bg-neutral-950 px-5 py-3 text-sm font-medium text-white hover:bg-neutral-800 disabled:opacity-50"><RefreshCw size={15} className={(loading || productsLoading) ? 'animate-spin' : ''} /> Refresh</button></div>

      {error && <div role="alert" className="mb-5 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"><AlertCircle size={17} className="mt-0.5 shrink-0" />{error}</div>}
      {notice && <div role="status" className="mb-5 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700">{notice}</div>}

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl bg-white p-5 shadow-sm"><div className="flex items-center justify-between text-neutral-500"><span className="text-sm">Total orders</span><ShoppingBag size={18} /></div><p className="mt-4 text-3xl font-semibold">{orders.length}</p></div>
        <div className="rounded-2xl bg-white p-5 shadow-sm"><div className="flex items-center justify-between text-neutral-500"><span className="text-sm">Pending orders</span><PackageCheck size={18} /></div><p className="mt-4 text-3xl font-semibold">{pendingOrders}</p></div>
        <div className="rounded-2xl bg-white p-5 shadow-sm"><div className="flex items-center justify-between text-neutral-500"><span className="text-sm">Order value</span><IndianRupee size={18} /></div><p className="mt-4 text-3xl font-semibold">{money(totalRevenue)}</p><p className="mt-1 text-xs text-neutral-400">Excludes cancelled orders</p></div>
        <div className="rounded-2xl bg-white p-5 shadow-sm"><div className="flex items-center justify-between text-neutral-500"><span className="text-sm">Customers</span><Users size={18} /></div><p className="mt-4 text-3xl font-semibold">{customers}</p></div>
      </section>

      <div className="mt-9 flex gap-2 border-b border-neutral-200">
        <button onClick={() => { setActiveTab('orders'); setError(''); setNotice('') }} className={`flex items-center gap-2 border-b-2 px-5 py-3 text-sm font-semibold ${activeTab === 'orders' ? 'border-neutral-950 text-neutral-950' : 'border-transparent text-neutral-500'}`}><ShoppingBag size={16} /> Orders</button>
        <button onClick={() => { setActiveTab('products'); setError(''); setNotice('') }} className={`flex items-center gap-2 border-b-2 px-5 py-3 text-sm font-semibold ${activeTab === 'products' ? 'border-neutral-950 text-neutral-950' : 'border-transparent text-neutral-500'}`}><Package size={16} /> Products ({products.length})</button>
      </div>

      {activeTab === 'orders' && <section className="mt-5 overflow-hidden rounded-2xl bg-white shadow-sm">
        <div className="flex flex-col gap-4 border-b border-neutral-100 p-5 md:flex-row md:items-center md:justify-between md:px-6"><div><h2 className="text-lg font-semibold">Customer orders</h2><p className="mt-1 text-xs text-neutral-500">View order details and update fulfilment status.</p></div>
          <div className="relative w-full md:max-w-xs"><Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" /><input value={search} onChange={event => setSearch(event.target.value)} placeholder="Search order, name, email..." className="w-full rounded-full border border-neutral-200 py-2.5 pl-9 pr-4 text-sm outline-none focus:border-neutral-500" /></div>
        </div>
        {loading ? <div className="p-12 text-center text-sm text-neutral-500">Loading orders...</div> : filteredOrders.length === 0 ? <div className="p-12 text-center text-sm text-neutral-500">{orders.length === 0 ? 'No orders have been placed yet.' : 'No orders match your search.'}</div> :
          <div className="divide-y divide-neutral-100">{filteredOrders.map(order => <article key={order.id} className="p-5 md:px-6"><div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
            <div className="min-w-0 flex-1"><div className="flex flex-wrap items-center gap-2"><h3 className="font-semibold">{order.order_number}</h3><span className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${statusClass(order.order_status)}`}>{order.order_status}</span></div>
              <p className="mt-1 text-xs text-neutral-400">{new Date(order.created_at).toLocaleString('en-IN')}</p><div className="mt-4 grid gap-3 text-sm sm:grid-cols-2"><div><p className="font-medium">{order.customer_name}</p><p className="text-xs text-neutral-500">{order.email} · {order.phone}</p></div><div className="text-xs leading-5 text-neutral-500">{order.address_line}, {order.city}, {order.state} - {order.pincode}</div></div>
              <div className="mt-4 space-y-2">{(order.order_items ?? []).map(item => <div key={item.id} className="flex items-center gap-3 text-xs">{item.product_image ? <img src={item.product_image} alt={item.product_name} className="h-11 w-11 rounded-lg bg-neutral-100 object-cover" /> : <div className="h-11 w-11 rounded-lg bg-neutral-100" />}<div className="min-w-0 flex-1"><p className="truncate font-medium">{item.product_name}</p><p className="text-neutral-500">Qty {item.quantity}{item.size ? ` · Size ${item.size}` : ''}</p></div><p className="font-medium">{money(Number(item.price) * item.quantity)}</p></div>)}</div>
            </div><div className="flex flex-col gap-3 border-t border-neutral-100 pt-4 lg:w-64 lg:border-l lg:border-t-0 lg:pl-5 lg:pt-0">
              <div><p className="text-xs text-neutral-500">Order total</p><p className="mt-1 text-xl font-semibold">{money(Number(order.total_amount))}</p><p className="mt-1 text-xs text-neutral-500">{order.payment_method} · Payment: {order.payment_status}</p></div>
              <label className="text-xs font-medium text-neutral-600">Update order status</label>
              <select value={order.order_status} disabled={updatingId === order.id} onChange={event => void updateStatus(order.id, event.target.value)} className="w-full rounded-xl border border-neutral-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-neutral-500 disabled:opacity-50">{ORDER_STATUSES.map(status => <option key={status} value={status}>{status}</option>)}</select>
              {updatingId === order.id && <p className="text-xs text-neutral-400">Saving status...</p>}
              <div className="mt-1 border-t border-neutral-100 pt-3">
                <p className="mb-2 text-xs font-semibold text-neutral-700">Courier tracking details</p>
                <input value={(trackingDrafts[order.id] ?? { courier_name: order.courier_name ?? '', tracking_number: order.tracking_number ?? '' }).courier_name} onChange={event => setTrackingDrafts(current => ({ ...current, [order.id]: { ...(current[order.id] ?? { courier_name: order.courier_name ?? '', tracking_number: order.tracking_number ?? '' }), courier_name: event.target.value } }))} placeholder="Courier name (e.g. Delhivery)" className="mb-2 w-full rounded-lg border border-neutral-200 px-3 py-2 text-xs outline-none focus:border-neutral-500" />
                <input value={(trackingDrafts[order.id] ?? { courier_name: order.courier_name ?? '', tracking_number: order.tracking_number ?? '' }).tracking_number} onChange={event => setTrackingDrafts(current => ({ ...current, [order.id]: { ...(current[order.id] ?? { courier_name: order.courier_name ?? '', tracking_number: order.tracking_number ?? '' }), tracking_number: event.target.value } }))} placeholder="Tracking number" className="w-full rounded-lg border border-neutral-200 px-3 py-2 text-xs outline-none focus:border-neutral-500" />
                <button type="button" onClick={() => void saveTrackingDetails(order.id)} disabled={savingTrackingId === order.id} className="mt-2 w-full rounded-lg bg-neutral-950 px-3 py-2.5 text-xs font-semibold text-white hover:bg-neutral-800 disabled:opacity-50">{savingTrackingId === order.id ? 'Saving...' : 'Save tracking details'}</button>
              </div>
              {order.tracking_number && <p className="text-[11px] text-neutral-500">Saved: {order.courier_name || 'Courier not set'} · {order.tracking_number}</p>}
            </div>
          </div></article>)}</div>}
      </section>}

      {activeTab === 'products' && <section className="mt-5 overflow-hidden rounded-2xl bg-white shadow-sm">
        <div className="flex flex-col gap-4 border-b border-neutral-100 p-5 md:flex-row md:items-center md:justify-between md:px-6"><div><h2 className="text-lg font-semibold">Product catalogue</h2><p className="mt-1 text-xs text-neutral-500">Add, edit, activate or remove products in your database.</p></div>
          <div className="flex flex-col gap-2 sm:flex-row"><div className="relative"><Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" /><input value={productSearch} onChange={event => setProductSearch(event.target.value)} placeholder="Search products..." className="w-full rounded-full border border-neutral-200 py-2.5 pl-9 pr-4 text-sm outline-none focus:border-neutral-500 sm:w-52" /></div>
            <button onClick={openNewProductForm} className="flex items-center justify-center gap-2 rounded-full bg-neutral-950 px-5 py-2.5 text-sm font-medium text-white hover:bg-neutral-800"><Plus size={16} /> Add product</button></div>
        </div>
        {showProductForm && <form onSubmit={saveProduct} className="border-b border-neutral-200 bg-neutral-50 p-5 md:p-6">
          <div className="mb-5 flex items-center justify-between"><div><h3 className="font-semibold">{editingProductId ? 'Edit product' : 'Add a new product'}</h3><p className="mt-1 text-xs text-neutral-500">Fields marked * are required.</p></div><button type="button" onClick={() => setShowProductForm(false)} className="rounded-full p-2 hover:bg-neutral-200" aria-label="Close product form"><X size={18} /></button></div>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="text-xs font-medium">Product name *<input required value={productForm.name} onChange={e => setProductForm(v => ({ ...v, name: e.target.value }))} className="mt-2 w-full rounded-xl border border-neutral-200 bg-white px-3 py-3 text-sm" placeholder="e.g. VYRO Urban Runner" /></label>
            <label className="text-xs font-medium">Category *<select required value={productForm.category_id} onChange={e => setProductForm(v => ({ ...v, category_id: e.target.value }))} className="mt-2 w-full rounded-xl border border-neutral-200 bg-white px-3 py-3 text-sm"><option value="">Select category</option>{categories.map(category => <option key={category.id} value={category.id}>{category.name}</option>)}</select></label>
            <label className="text-xs font-medium">Price (₹) *<input required type="number" min="1" step="1" value={productForm.price} onChange={e => setProductForm(v => ({ ...v, price: e.target.value }))} className="mt-2 w-full rounded-xl border border-neutral-200 bg-white px-3 py-3 text-sm" placeholder="2499" /></label>
            <label className="text-xs font-medium">Stock quantity *<input required type="number" min="0" step="1" value={productForm.stock} onChange={e => setProductForm(v => ({ ...v, stock: e.target.value }))} className="mt-2 w-full rounded-xl border border-neutral-200 bg-white px-3 py-3 text-sm" placeholder="10" /></label>
            <div className="sm:col-span-2">
              <label className="text-xs font-medium">Upload product image from your laptop
                <input type="file" accept="image/jpeg,image/png,image/webp,image/gif"
                  onChange={e => setSelectedImage(e.target.files?.[0] ?? null)}
                  className="mt-2 block w-full rounded-xl border border-neutral-200 bg-white px-3 py-3 text-sm" />
              </label>
              <p className="mt-1 text-xs text-neutral-500">JPG, PNG, WEBP or GIF · Maximum 5 MB. The image uploads to Supabase when you save the product.</p>
              {selectedImage && <p className="mt-2 text-xs text-emerald-700">Selected: {selectedImage.name}</p>}
              <label className="mt-4 block text-xs font-medium">Or paste an existing image URL
                <input type="url" value={productForm.image_url} onChange={e => setProductForm(v => ({ ...v, image_url: e.target.value }))} className="mt-2 w-full rounded-xl border border-neutral-200 bg-white px-3 py-3 text-sm" placeholder="https://example.com/product-image.jpg" />
              </label>
              {productForm.image_url && !selectedImage && <img src={productForm.image_url} alt="Product preview" className="mt-3 h-24 w-24 rounded-xl border border-neutral-200 object-cover" />}
            </div>
            <label className="text-xs font-medium sm:col-span-2">Description<textarea rows={3} value={productForm.description} onChange={e => setProductForm(v => ({ ...v, description: e.target.value }))} className="mt-2 w-full rounded-xl border border-neutral-200 bg-white px-3 py-3 text-sm" placeholder="Describe the product..." /></label>
            <label className="flex items-center gap-2 text-sm sm:col-span-2"><input type="checkbox" checked={productForm.is_active} onChange={e => setProductForm(v => ({ ...v, is_active: e.target.checked }))} className="h-4 w-4" /> Make this product visible/active</label>
          </div>
          <div className="mt-5 flex flex-wrap gap-3"><button type="submit" disabled={savingProduct || categories.length === 0} className="rounded-full bg-neutral-950 px-6 py-3 text-sm font-semibold text-white hover:bg-neutral-800 disabled:opacity-50">{savingProduct ? (selectedImage ? 'Uploading & saving...' : 'Saving...') : editingProductId ? 'Save changes' : 'Add product'}</button><button type="button" onClick={() => setShowProductForm(false)} className="rounded-full border border-neutral-300 px-6 py-3 text-sm">Cancel</button></div>
          {categories.length === 0 && <p className="mt-3 text-xs text-amber-700">No categories found. Add categories in the Supabase categories table before adding products.</p>}
        </form>}
        {productsLoading ? <div className="p-12 text-center text-sm text-neutral-500">Loading products...</div> : filteredProducts.length === 0 ? <div className="p-12 text-center text-sm text-neutral-500">{products.length === 0 ? 'No products found in the products table yet.' : 'No products match your search.'}</div> :
          <div className="divide-y divide-neutral-100">{filteredProducts.map(product => <article key={product.id} className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center md:px-6">
            {product.image_url ? <img src={product.image_url} alt={product.name} className="h-20 w-20 rounded-xl bg-neutral-100 object-cover" /> : <div className="grid h-20 w-20 place-items-center rounded-xl bg-neutral-100"><Package className="text-neutral-400" /></div>}
            <div className="min-w-0 flex-1"><div className="flex flex-wrap items-center gap-2"><h3 className="font-semibold">{product.name}</h3><span className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${product.is_active ? 'bg-emerald-100 text-emerald-700' : 'bg-neutral-100 text-neutral-500'}`}>{product.is_active ? 'Active' : 'Hidden'}</span></div><p className="mt-1 text-xs text-neutral-500">{categories.find(c => c.id === product.category_id)?.name ?? 'Uncategorised'} · Stock: {product.stock}</p><p className="mt-2 text-sm font-semibold">{money(Number(product.price))}</p></div>
            <div className="flex gap-2"><button onClick={() => openEditProductForm(product)} className="flex items-center gap-2 rounded-full border border-neutral-200 px-4 py-2 text-xs font-medium hover:bg-neutral-50"><Pencil size={14} /> Edit</button><button onClick={() => void deleteProduct(product)} className="flex items-center gap-2 rounded-full border border-red-200 px-4 py-2 text-xs font-medium text-red-600 hover:bg-red-50"><Trash2 size={14} /> Delete</button></div>
          </article>)}</div>}
      </section>}
      <p className="mt-5 text-center text-xs text-neutral-400">VYRO Admin · Keep customer and order information private.</p>
    </main>
  </div>
}
