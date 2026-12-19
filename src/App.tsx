
import { useEffect, useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Admin from './pages/Admin'
import { supabase } from './lib/supabase'
import Auth from './pages/Auth'
import Addresses from './pages/Addresses'
import type { User } from '@supabase/supabase-js'
import {
  Search,
  ShoppingBag,
  Heart,
  Menu,
  X,
  ArrowRight,
  Truck,
  ShieldCheck,
  RefreshCw,
  CheckCircle,
  UserRound,
} from 'lucide-react'

const categories = [
  {
    name: 'Sneakers',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700',
  },
  {
    name: 'Casual Shoes',
    image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=700',
  },
  {
    name: 'Watches',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700',
  },
  {
    name: 'Bags',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=700',
  },
]

const products = [
  {
    id: 1,
    name: 'Urban Runner',
    category: 'Sneakers',
    price: 2499,
    tag: 'BESTSELLER',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700',
  },
  {
    id: 2,
    name: 'Cloud Street',
    category: 'Sneakers',
    price: 2899,
    tag: 'NEW ARRIVAL',
    image: 'https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?w=700',
  },
  {
    id: 3,
    name: 'Night Flex',
    category: 'Sneakers',
    price: 2199,
    tag: '',
    image: 'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=700',
  },
  {
    id: 4,
    name: 'Retro Motion',
    category: 'Sneakers',
    price: 3199,
    tag: 'TRENDING',
    image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=700',
  },
  {
    id: 5,
    name: 'Classic Street',
    category: 'Casual Shoes',
    price: 1899,
    tag: 'NEW ARRIVAL',
    image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=700',
  },
  {
    id: 6,
    name: 'Urban Loafer',
    category: 'Casual Shoes',
    price: 2299,
    tag: '',
    image: 'https://images.unsplash.com/photo-1531310197839-ccf54634509e?w=700',
  },
  {
    id: 7,
    name: 'Daily Ease',
    category: 'Casual Shoes',
    price: 1699,
    tag: '',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700',
  },
  {
    id: 8,
    name: 'Heritage Walk',
    category: 'Casual Shoes',
    price: 2799,
    tag: 'PREMIUM',
    image: 'https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=700',
  },
  {
    id: 9,
    name: 'Essential Time',
    category: 'Watches',
    price: 3299,
    tag: '',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700',
  },
  {
    id: 10,
    name: 'Midnight Edge',
    category: 'Watches',
    price: 3799,
    tag: 'BESTSELLER',
    image: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=700',
  },
  {
    id: 11,
    name: 'Heritage Classic',
    category: 'Watches',
    price: 2999,
    tag: '',
    image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=700',
  },
  {
    id: 12,
    name: 'Golden Hour',
    category: 'Watches',
    price: 4199,
    tag: 'PREMIUM',
    image: 'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=700',
  },
  {
    id: 13,
    name: 'Everyday Carry',
    category: 'Bags',
    price: 1599,
    tag: '',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=700',
  },
  {
    id: 14,
    name: 'Metro Messenger',
    category: 'Bags',
    price: 2499,
    tag: 'NEW ARRIVAL',
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=700',
  },
  {
    id: 15,
    name: 'Nomad Duffle',
    category: 'Bags',
    price: 2899,
    tag: '',
    image: 'https://images.unsplash.com/photo-1622560480654-d96214fdc887?w=700',
  },
  {
    id: 16,
    name: 'Daily Muse',
    category: 'Bags',
    price: 1999,
    tag: 'TRENDING',
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=700',
  },
]

type Product = (typeof products)[number]

type CartItem = {
  product: Product
  quantity: number
  size: string
}

type Customer = {
  name: string
  email: string
  phone: string
  address: string
  city: string
  state: string
  pincode: string
}

type CustomerProfile = {
  full_name: string | null
  phone: string | null
  address: string | null
}

type CustomerOrder = {
  id: string
  order_number: string
  total_amount: number
  order_status: string
  payment_method: string
  payment_status: string
  courier_name?: string | null
  tracking_number?: string | null
  shipped_at?: string | null
  delivered_at?: string | null
  created_at: string
  order_items: { id: string; product_name: string; product_image: string | null; size: string | null; quantity: number; price: number }[]
}

type SavedAddress = {
  id: string
  address_type: string
  full_name: string
  phone: string
  address_line: string
  city: string
  state: string
  pincode: string
  is_default: boolean
}

function Storefront() {
  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const [wishlist, setWishlist] = useState<number[]>([])
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [sortOption, setSortOption] = useState('featured')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const [selectedProduct, setSelectedProduct] =
    useState<Product | null>(null)

  const [selectedSize, setSelectedSize] = useState('')
  const [quantity, setQuantity] = useState(1)

  const [isCartOpen, setIsCartOpen] = useState(false)
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false)
  const [orderPlaced, setOrderPlaced] = useState(false)
  const [isPlacingOrder, setIsPlacingOrder] = useState(false)
  const [orderError, setOrderError] = useState('')
  const [placedOrderNumber, setPlacedOrderNumber] = useState('')

  const [customer, setCustomer] = useState<Customer>({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: 'West Bengal',
    pincode: '',
  })

  const [paymentMethod, setPaymentMethod] = useState('cod')

  // SAVED DELIVERY ADDRESSES
  const [savedAddresses, setSavedAddresses] = useState<SavedAddress[]>([])
  const [selectedAddressId, setSelectedAddressId] = useState('')
  const [addressesLoading, setAddressesLoading] = useState(false)

  // CUSTOMER AUTHENTICATION
  const [showAuth, setShowAuth] = useState(false)
  const [showAccount, setShowAccount] = useState(false)
  const [showAddresses, setShowAddresses] = useState(false)
  const [showOrders, setShowOrders] = useState(false)
  const [myOrders, setMyOrders] = useState<CustomerOrder[]>([])
  const [ordersLoading, setOrdersLoading] = useState(false)
  const [ordersError, setOrdersError] = useState('')
  const [user, setUser] = useState<User | null>(null)
  const [profile, setProfile] = useState<CustomerProfile>({
    full_name: '',
    phone: '',
    address: '',
  })
  const [profileLoading, setProfileLoading] = useState(false)
  const [profileSaving, setProfileSaving] = useState(false)
  const [profileMessage, setProfileMessage] = useState('')

  // TEMPORARY SUPABASE CONNECTION TEST
  // The products table has not been created yet, so a missing-table
  // response still confirms that the request reached the Supabase API.
  useEffect(() => {
    const testSupabaseConnection = async () => {
      const { error } = await supabase
        .from('products')
        .select('id')
        .limit(1)

      if (!error) {
        console.log('Supabase connected successfully! Products table is accessible.')
        return
      }

      if (
        error.message.toLowerCase().includes('could not find the table') ||
        error.message.toLowerCase().includes('relation') &&
          error.message.toLowerCase().includes('does not exist')
      ) {
        console.log('Supabase API reached successfully. The products table has not been created yet.')
        return
      }

      console.error('Supabase connection test failed:', error.message)
    }

    testSupabaseConnection()
  }, [])

  // RESTORE THE SIGNED-IN USER AND LISTEN FOR AUTH CHANGES
  useEffect(() => {
    let mounted = true

    supabase.auth.getSession().then(({ data: { session }, error }) => {
      if (error) {
        console.error('Unable to restore authentication session:', error.message)
        return
      }
      if (mounted) setUser(session?.user ?? null)
    })

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })

    return () => {
      mounted = false
      subscription.unsubscribe()
    }
  }, [])

  // LOAD THE CUSTOMER PROFILE WHEN THE ACCOUNT PAGE OPENS
  useEffect(() => {
    if (!showAccount || !user) return

    let active = true
    const loadProfile = async () => {
      setProfileLoading(true)
      setProfileMessage('')

      const { data, error } = await supabase
        .from('profiles')
        .select('full_name, phone, address')
        .eq('id', user.id)
        .single()

      if (!active) return

      if (error) {
        console.error('Unable to load customer profile:', error.message)
        setProfileMessage(`Could not load profile: ${error.message}`)
      } else {
        setProfile({
          full_name: data.full_name ?? '',
          phone: data.phone ?? '',
          address: data.address ?? '',
        })
      }

      setProfileLoading(false)
    }

    loadProfile()
    return () => {
      active = false
    }
  }, [showAccount, user])

  // LOAD THE SIGNED-IN CUSTOMER'S ORDER HISTORY
  useEffect(() => {
    if (!showOrders || !user) return
    let active = true
    const loadOrders = async () => {
      setOrdersLoading(true)
      setOrdersError('')
      const { data, error } = await supabase
        .from('orders')
        .select('id, order_number, total_amount, order_status, payment_method, payment_status, courier_name, tracking_number, shipped_at, delivered_at, created_at, order_items(id, product_name, product_image, size, quantity, price)')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
      if (!active) return
      if (error) {
        console.error('Unable to load orders:', error.message)
        setOrdersError(error.message)
      } else {
        setMyOrders((data ?? []) as CustomerOrder[])
      }
      setOrdersLoading(false)
    }
    loadOrders()
    return () => { active = false }
  }, [showOrders, user])

  // LOAD SAVED ADDRESSES AND PREFILL CHECKOUT FOR THE SIGNED-IN CUSTOMER
  useEffect(() => {
    if (!isCheckoutOpen || !user) {
      if (!user) {
        setSavedAddresses([])
        setSelectedAddressId('')
      }
      return
    }

    let active = true

    const loadCheckoutDetails = async () => {
      setAddressesLoading(true)

      const [profileResult, addressResult] = await Promise.all([
        supabase
          .from('profiles')
          .select('full_name, phone, address')
          .eq('id', user.id)
          .single(),
        supabase
          .from('addresses')
          .select('id, address_type, full_name, phone, address_line, city, state, pincode, is_default')
          .eq('user_id', user.id)
          .order('is_default', { ascending: false })
          .order('created_at', { ascending: false }),
      ])

      if (!active) return

      if (profileResult.error) {
        console.error('Unable to load checkout profile:', profileResult.error.message)
      }

      const profileData = profileResult.data
      setCustomer((current) => ({
        ...current,
        name: current.name || profileData?.full_name || '',
        email: current.email || user.email || '',
        phone: current.phone || profileData?.phone || '',
        address: current.address || profileData?.address || '',
      }))

      if (addressResult.error) {
        console.error('Unable to load saved addresses:', addressResult.error.message)
        setSavedAddresses([])
        setSelectedAddressId('')
      } else {
        const addresses = (addressResult.data ?? []) as SavedAddress[]
        setSavedAddresses(addresses)

        if (addresses.length > 0) {
          const preferredAddress = addresses.find((address) => address.is_default) ?? addresses[0]
          setSelectedAddressId(preferredAddress.id)
          setCustomer((current) => ({
            ...current,
            name: preferredAddress.full_name || current.name,
            email: current.email || user.email || '',
            phone: preferredAddress.phone || current.phone,
            address: preferredAddress.address_line,
            city: preferredAddress.city,
            state: preferredAddress.state,
            pincode: preferredAddress.pincode,
          }))
        }
      }

      setAddressesLoading(false)
    }

    loadCheckoutDetails()

    return () => {
      active = false
    }
  }, [isCheckoutOpen, user])

  const selectSavedAddress = (addressId: string) => {
    setSelectedAddressId(addressId)
    const address = savedAddresses.find((item) => item.id === addressId)
    if (!address) return

    setCustomer((current) => ({
      ...current,
      name: address.full_name,
      phone: address.phone,
      address: address.address_line,
      city: address.city,
      state: address.state,
      pincode: address.pincode,
    }))
  }

  const updateProfileField = (field: keyof CustomerProfile, value: string) => {
    setProfile((current) => ({ ...current, [field]: value }))
  }

  const saveProfile = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!user) return

    setProfileSaving(true)
    setProfileMessage('')

    const { error } = await supabase
      .from('profiles')
      .update({
        full_name: profile.full_name?.trim() || null,
        phone: profile.phone?.trim() || null,
        address: profile.address?.trim() || null,
        updated_at: new Date().toISOString(),
      })
      .eq('id', user.id)

    setProfileSaving(false)

    if (error) {
      console.error('Unable to save customer profile:', error.message)
      setProfileMessage(`Could not save profile: ${error.message}`)
      return
    }

    setProfileMessage('Your profile has been saved successfully.')
  }

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0,
  )

  const subtotal = cartItems.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0,
  )

  const deliveryCharge = subtotal === 0 || subtotal >= 999 ? 0 : 99
  const totalAmount = subtotal + deliveryCharge

  const toggleWishlist = (id: number) => {
    setWishlist((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    )
  }

  const openProduct = (product: Product) => {
    setSelectedProduct(product)
    setSelectedSize('')
    setQuantity(1)
    setIsCartOpen(false)
    setIsCheckoutOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const filteredProducts = products
    .filter((product) => {
      const matchesCategory =
        selectedCategory === 'All' ||
        product.category === selectedCategory

      const matchesSearch =
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.category.toLowerCase().includes(searchQuery.toLowerCase())

      return matchesCategory && matchesSearch
    })
    .sort((a, b) => {
      if (sortOption === 'low-high') return a.price - b.price
      if (sortOption === 'high-low') return b.price - a.price
      return 0
    })

  const isFootwear =
    selectedProduct?.category === 'Sneakers' ||
    selectedProduct?.category === 'Casual Shoes'

  const addToBag = (amount: number) => {
    if (!selectedProduct) return

    if (isFootwear && !selectedSize) {
      alert('Please select a shoe size.')
      return
    }

    setCartItems((currentItems) => {
      const existingItem = currentItems.find(
        (item) =>
          item.product.id === selectedProduct.id &&
          item.size === selectedSize,
      )

      if (existingItem) {
        return currentItems.map((item) =>
          item.product.id === selectedProduct.id &&
          item.size === selectedSize
            ? { ...item, quantity: item.quantity + amount }
            : item,
        )
      }

      return [
        ...currentItems,
        {
          product: selectedProduct,
          quantity: amount,
          size: selectedSize,
        },
      ]
    })

    setSelectedProduct(null)
    setSelectedSize('')
    setQuantity(1)
    setIsCartOpen(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const updateCartQuantity = (
    productId: number,
    size: string,
    change: number,
  ) => {
    setCartItems((items) =>
      items
        .map((item) =>
          item.product.id === productId && item.size === size
            ? { ...item, quantity: item.quantity + change }
            : item,
        )
        .filter((item) => item.quantity > 0),
    )
  }

  const removeFromCart = (productId: number, size: string) => {
    setCartItems((items) =>
      items.filter(
        (item) =>
          !(item.product.id === productId && item.size === size),
      ),
    )
  }

  const goToShop = () => {
    setIsCartOpen(false)
    setIsCheckoutOpen(false)
    setOrderPlaced(false)
    setSelectedProduct(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const updateCustomer = (field: keyof Customer, value: string) => {
    setCustomer((current) => ({
      ...current,
      [field]: value,
    }))
  }

  const placeOrder = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setOrderError('')

    if (cartItems.length === 0) {
      setOrderError('Your shopping bag is empty.')
      return
    }

    if (!user) {
      setOrderError('Please sign in before placing an order.')
      setShowAuth(true)
      return
    }

    if (isPlacingOrder) return

    const requiredValues = [
      customer.name,
      customer.email,
      customer.phone,
      customer.address,
      customer.city,
      customer.state,
      customer.pincode,
    ]

    if (requiredValues.some((value) => !value.trim())) {
      setOrderError('Please complete all delivery and contact details.')
      return
    }

    setIsPlacingOrder(true)

    try {
      const orderNumber = `VYR-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`

      const { data: order, error: orderInsertError } = await supabase
        .from('orders')
        .insert({
          user_id: user.id,
          order_number: orderNumber,
          customer_name: customer.name.trim(),
          email: customer.email.trim(),
          phone: customer.phone.trim(),
          address_line: customer.address.trim(),
          city: customer.city.trim(),
          state: customer.state.trim(),
          pincode: customer.pincode.trim(),
          subtotal,
          shipping_charge: deliveryCharge,
          total_amount: totalAmount,
          payment_method: paymentMethod,
          payment_status: 'Pending',
          order_status: 'Pending',
        })
        .select('id')
        .single()

      if (orderInsertError) throw orderInsertError

      const orderItems = cartItems.map((item) => ({
        order_id: order.id,
        product_name: item.product.name,
        product_image: item.product.image,
        size: item.size || null,
        quantity: item.quantity,
        price: item.product.price,
      }))

      const { error: itemsInsertError } = await supabase
        .from('order_items')
        .insert(orderItems)

      if (itemsInsertError) {
        throw new Error(
          `Your order record was created, but its product items could not be saved. Please contact support with order number ${orderNumber}. Details: ${itemsInsertError.message}`,
        )
      }

      setPlacedOrderNumber(orderNumber)
      setOrderPlaced(true)
      setCartItems([])
      setIsCheckoutOpen(false)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'An unexpected error occurred.'
      console.error('Unable to place order:', error)
      setOrderError(`Unable to place your order: ${message}`)
    } finally {
      setIsPlacingOrder(false)
    }
  }

  // LOGIN / REGISTRATION PAGE
  if (showAuth) {
    return (
      <Auth
        onAuthSuccess={() => {
          setShowAuth(false)
          setShowAccount(false)
        }}
      />
    )
  }

  // CUSTOMER ADDRESS BOOK PAGE
  if (showAddresses && user) {
    return (
      <div className="min-h-screen bg-[#090909] text-white">
        <div className="mx-auto max-w-4xl px-5 pt-6">
          <button
            onClick={() => setShowAddresses(false)}
            className="text-sm text-gray-300 hover:text-white"
          >
            ← Back to my profile
          </button>
        </div>
        <Addresses />
      </div>
    )
  }

  // CUSTOMER ORDER HISTORY PAGE
  if (showOrders && user) {
    return (
      <div className="min-h-screen bg-[#faf9f6] text-[#171717]">
        <header className="flex h-20 items-center justify-between border-b border-black/10 px-6 md:px-12">
          <button onClick={() => setShowOrders(false)} className="text-xs font-bold uppercase tracking-wider hover:text-[#a65d42]">← Back to profile</button>
          <button onClick={() => { setShowOrders(false); setShowAccount(false) }} className="text-3xl font-black tracking-[-0.08em]">VYRO<span className="text-[#a65d42]">.</span></button>
          <span className="w-20" />
        </header>
        <main className="mx-auto max-w-5xl px-6 py-12 md:py-16">
          <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#a65d42]">Your VYRO purchases</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight">My orders</h1>
          <p className="mt-3 text-sm text-neutral-500">View your order history and purchased items.</p>
          {ordersLoading ? <p className="mt-10 text-sm text-neutral-500">Loading your orders...</p> : null}
          {ordersError ? <p role="alert" className="mt-8 border border-red-200 bg-red-50 p-4 text-sm text-red-700">Could not load orders: {ordersError}</p> : null}
          {!ordersLoading && !ordersError && myOrders.length === 0 ? (
            <div className="mt-10 border border-black/10 bg-white p-10 text-center">
              <ShoppingBag size={38} className="mx-auto text-neutral-400" />
              <h2 className="mt-5 text-xl font-semibold">No orders yet</h2>
              <p className="mt-2 text-sm text-neutral-500">Your purchases will appear here after you place an order.</p>
              <button onClick={() => { setShowOrders(false); setShowAccount(false) }} className="mt-6 bg-[#171717] px-7 py-4 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#a65d42]">Explore VYRO</button>
            </div>
          ) : null}
          <div className="mt-8 space-y-6">
            {myOrders.map((order) => (
              <article key={order.id} className="border border-black/10 bg-white p-5 md:p-7">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-black/10 pb-5">
                  <div><p className="text-xs text-neutral-500">Order number</p><p className="mt-1 text-sm font-bold">{order.order_number}</p><p className="mt-2 text-xs text-neutral-500">{new Date(order.created_at).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })}</p></div>
                  <div className="text-right"><span className="inline-block bg-[#f1efeb] px-3 py-2 text-xs font-semibold">{order.order_status}</span><p className="mt-3 text-lg font-semibold">₹{Number(order.total_amount).toLocaleString('en-IN')}</p></div>
                </div>
                {(() => {
                  const steps = ['Pending', 'Confirmed', 'Processing', 'Shipped', 'Out for delivery', 'Delivered']
                  const currentStatus = (order.order_status || 'Pending').toLowerCase()
                  const isCancelled = currentStatus === 'cancelled'
                  const currentIndex = steps.findIndex((step) => step.toLowerCase() === currentStatus)
                  return (
                    <section className="mt-6 border border-black/10 bg-[#fcfbf9] p-5 md:p-6" aria-label="Order tracking">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#a65d42]">Order tracking</p>
                          <h2 className="mt-1 text-lg font-semibold">{isCancelled ? 'Order cancelled' : order.order_status}</h2>
                        </div>
                        {order.tracking_number ? <span className="bg-white px-3 py-2 text-xs font-semibold">Tracking: {order.tracking_number}</span> : null}
                      </div>
                      {isCancelled ? (
                        <p className="mt-4 text-sm text-red-700">This order has been cancelled. Please contact VYRO support if you need help.</p>
                      ) : (
                        <ol className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
                          {steps.map((step, index) => {
                            const completed = currentIndex >= index && currentIndex !== -1
                            return (
                              <li key={step} className="flex items-start gap-2">
                                <span className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${completed ? 'bg-[#171717] text-white' : 'border border-neutral-300 bg-white text-neutral-400'}`}>{completed ? '✓' : index + 1}</span>
                                <span className={`text-xs leading-5 ${completed ? 'font-semibold text-[#171717]' : 'text-neutral-400'}`}>{step}</span>
                              </li>
                            )
                          })}
                        </ol>
                      )}
                      <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 border-t border-black/10 pt-4 text-xs text-neutral-500">
                        {order.courier_name ? <span>Courier: <strong className="font-semibold text-neutral-700">{order.courier_name}</strong></span> : null}
                        {order.shipped_at ? <span>Shipped: {new Date(order.shipped_at).toLocaleDateString('en-IN')}</span> : null}
                        {order.delivered_at ? <span>Delivered: {new Date(order.delivered_at).toLocaleDateString('en-IN')}</span> : null}
                        {!order.tracking_number && !order.courier_name ? <span>Courier and tracking details will appear here when your order is shipped.</span> : null}
                      </div>
                    </section>
                  )
                })()}
                <div className="mt-5 space-y-4">
                  {(order.order_items ?? []).map((item) => (
                    <div key={item.id} className="flex items-center gap-4">
                      {item.product_image ? <img src={item.product_image} alt={item.product_name} className="h-16 w-16 object-cover bg-[#f1efeb]" /> : <div className="h-16 w-16 bg-[#f1efeb]" />}
                      <div className="min-w-0 flex-1"><p className="text-sm font-semibold">{item.product_name}</p><p className="mt-1 text-xs text-neutral-500">Qty: {item.quantity}{item.size ? ` · Size: ${item.size}` : ''}</p></div>
                      <p className="text-sm font-medium">₹{(Number(item.price) * item.quantity).toLocaleString('en-IN')}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-5 flex flex-wrap justify-between gap-3 border-t border-black/10 pt-4 text-xs text-neutral-500"><span>Payment: {order.payment_method === 'cod' ? 'Cash on Delivery' : order.payment_method}</span><span>Payment status: {order.payment_status}</span></div>
              </article>
            ))}
          </div>
        </main>
      </div>
    )
  }

  // CUSTOMER ACCOUNT PAGE
  if (showAccount && user) {
    return (
      <div className="min-h-screen bg-[#faf9f6] text-[#171717]">
        <header className="flex h-20 items-center justify-between border-b border-black/10 px-6 md:px-12">
          <button
            onClick={() => setShowAccount(false)}
            className="text-xs font-bold uppercase tracking-wider hover:text-[#a65d42]"
          >
            ← Back to shop
          </button>
          <button
            onClick={() => setShowAccount(false)}
            className="text-3xl font-black tracking-[-0.08em]"
          >
            VYRO<span className="text-[#a65d42]">.</span>
          </button>
          <span className="w-20" />
        </header>

        <main className="mx-auto max-w-3xl px-6 py-12 md:py-16">
          <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#a65d42]">
            Customer account
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight">
            My profile
          </h1>
          <p className="mt-3 text-sm text-neutral-500">
            Manage your personal details and delivery address.
          </p>

          <form onSubmit={saveProfile} className="mt-10 border border-black/10 bg-white p-6 md:p-8">
            <div className="mb-8 flex items-center gap-4 border-b border-black/10 pb-6">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#f1efeb]">
                <UserRound size={27} strokeWidth={1.4} />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold">{profile.full_name || 'VYRO customer'}</p>
                <p className="mt-1 break-all text-xs text-neutral-500">{user.email}</p>
              </div>
            </div>

            {profileLoading ? (
              <p className="py-8 text-sm text-neutral-500">Loading your profile...</p>
            ) : (
              <div className="space-y-6">
                <div>
                  <label htmlFor="profile-name" className="mb-2 block text-xs font-semibold">Full name</label>
                  <input
                    id="profile-name"
                    type="text"
                    autoComplete="name"
                    value={profile.full_name ?? ''}
                    onChange={(e) => updateProfileField('full_name', e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full border border-black/15 bg-[#faf9f6] px-4 py-4 text-sm outline-none focus:border-black"
                  />
                </div>

                <div>
                  <label htmlFor="profile-email" className="mb-2 block text-xs font-semibold">Email address</label>
                  <input
                    id="profile-email"
                    type="email"
                    value={user.email ?? ''}
                    readOnly
                    className="w-full cursor-not-allowed border border-black/10 bg-neutral-100 px-4 py-4 text-sm text-neutral-500 outline-none"
                  />
                  <p className="mt-2 text-[11px] text-neutral-400">Your login email cannot be changed here.</p>
                </div>

                <div>
                  <label htmlFor="profile-phone" className="mb-2 block text-xs font-semibold">Phone number</label>
                  <input
                    id="profile-phone"
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel"
                    pattern="[0-9]{10}"
                    maxLength={10}
                    value={profile.phone ?? ''}
                    onChange={(e) => updateProfileField('phone', e.target.value.replace(/\D/g, '').slice(0, 10))}
                    placeholder="Enter your 10-digit mobile number"
                    className="w-full border border-black/15 bg-[#faf9f6] px-4 py-4 text-sm outline-none focus:border-black"
                  />
                </div>

                <div>
                  <label htmlFor="profile-address" className="mb-2 block text-xs font-semibold">Delivery address</label>
                  <textarea
                    id="profile-address"
                    rows={4}
                    autoComplete="street-address"
                    value={profile.address ?? ''}
                    onChange={(e) => updateProfileField('address', e.target.value)}
                    placeholder="House number, street, locality, city, state and PIN code"
                    className="w-full resize-y border border-black/15 bg-[#faf9f6] px-4 py-4 text-sm outline-none focus:border-black"
                  />
                </div>
              </div>
            )}

            {profileMessage && (
              <p role="status" className="mt-5 text-sm text-[#a65d42]">{profileMessage}</p>
            )}

            <button
              type="submit"
              disabled={profileLoading || profileSaving}
              className="mt-8 w-full bg-[#171717] px-8 py-4 text-[10px] font-bold uppercase tracking-[0.2em] text-white transition hover:bg-[#a65d42] disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
            >
              {profileSaving ? 'Saving...' : 'Save profile'}
            </button>
          </form>

          <button
            onClick={() => setShowOrders(true)}
            className="mt-8 block text-xs font-bold uppercase tracking-wider text-neutral-700 underline underline-offset-4 hover:text-[#a65d42]"
          >
            View my orders →
          </button>

          <button
            onClick={() => setShowAddresses(true)}
            className="mt-6 block text-xs font-bold uppercase tracking-wider text-neutral-700 underline underline-offset-4 hover:text-[#a65d42]"
          >
            Manage delivery addresses →
          </button>

          <button
            onClick={async () => {
              const { error } = await supabase.auth.signOut()
              if (error) {
                alert(`Unable to sign out: ${error.message}`)
                return
              }
              setShowAccount(false)
            }}
            className="mt-6 text-xs font-bold uppercase tracking-wider text-neutral-500 underline underline-offset-4 hover:text-[#a65d42]"
          >
            Sign out
          </button>
        </main>
      </div>
    )
  }

  // ORDER CONFIRMATION PAGE
  if (orderPlaced) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#faf9f6] px-6 text-[#171717]">
        <div className="w-full max-w-lg bg-white p-8 text-center shadow-sm md:p-12">
          <CheckCircle
            size={64}
            className="mx-auto text-green-600"
            strokeWidth={1.4}
          />

          <p className="mt-8 text-[10px] font-bold uppercase tracking-[0.3em] text-[#a65d42]">
            Thank you for shopping with VYRO
          </p>

          <h1 className="mt-4 text-3xl font-semibold">
            Order placed!
          </h1>

          <p className="mt-5 text-sm leading-7 text-neutral-500">
            Your order and product details have been saved successfully.
            Payment has not been collected. We will process the order according
            to the selected payment method.
          </p>

          <div className="mt-8 border border-black/10 p-5 text-left">
            <p className="text-xs text-neutral-500">Order number</p>
            <p className="mt-1 text-sm font-semibold">{placedOrderNumber}</p>

            <p className="mt-4 text-xs text-neutral-500">Customer</p>
            <p className="mt-1 text-sm font-semibold">{customer.name}</p>

            <p className="mt-4 text-xs text-neutral-500">Payment method</p>
            <p className="mt-1 text-sm font-semibold">
              {paymentMethod === 'cod' ? 'Cash on Delivery' : 'Demo UPI'}
            </p>
          </div>

          <button
            onClick={goToShop}
            className="mt-8 w-full bg-[#171717] py-5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#a65d42]"
          >
            Continue shopping
          </button>
        </div>
      </div>
    )
  }

  // CHECKOUT PAGE
  if (isCheckoutOpen) {
    return (
      <div className="min-h-screen bg-[#faf9f6] text-[#171717]">
        <header className="flex h-20 items-center justify-between border-b border-black/10 px-6 md:px-12">
          <button
            onClick={() => {
              setIsCheckoutOpen(false)
              setIsCartOpen(true)
            }}
            className="text-xs font-bold uppercase tracking-wider hover:text-[#a65d42]"
          >
            ← Back to bag
          </button>

          <button
            onClick={goToShop}
            className="text-3xl font-black tracking-[-0.08em]"
          >
            VYRO<span className="text-[#a65d42]">.</span>
          </button>

          <ShoppingBag size={22} />
        </header>

        <main className="mx-auto max-w-7xl px-6 py-12 md:px-12 md:py-20">
          <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#a65d42]">
            Almost yours
          </p>

          <h1 className="mt-3 text-4xl font-semibold tracking-tight">
            Checkout
          </h1>

          <form
            onSubmit={placeOrder}
            className="mt-12 grid gap-12 lg:grid-cols-[1fr_380px]"
          >
            <div className="space-y-10">
              {/* CUSTOMER INFORMATION */}
              <section>
                <h2 className="text-xl font-semibold">
                  Contact information
                </h2>

                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label className="mb-2 block text-xs font-semibold">
                      Full name *
                    </label>
                    <input
                      required
                      type="text"
                      autoComplete="name"
                      value={customer.name}
                      onChange={(e) =>
                        updateCustomer('name', e.target.value)
                      }
                      placeholder="Enter your full name"
                      className="w-full border border-black/15 bg-white px-4 py-4 text-sm outline-none focus:border-black"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-xs font-semibold">
                      Email address *
                    </label>
                    <input
                      required
                      type="email"
                      autoComplete="email"
                      value={customer.email}
                      onChange={(e) =>
                        updateCustomer('email', e.target.value)
                      }
                      placeholder="you@example.com"
                      className="w-full border border-black/15 bg-white px-4 py-4 text-sm outline-none focus:border-black"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-xs font-semibold">
                      Mobile number *
                    </label>
                    <input
                      required
                      type="tel"
                      autoComplete="tel"
                      pattern="[0-9]{10}"
                      maxLength={10}
                      value={customer.phone}
                      onChange={(e) =>
                        updateCustomer(
                          'phone',
                          e.target.value.replace(/\D/g, ''),
                        )
                      }
                      placeholder="10-digit mobile number"
                      className="w-full border border-black/15 bg-white px-4 py-4 text-sm outline-none focus:border-black"
                    />
                  </div>
                </div>
              </section>

              {/* DELIVERY ADDRESS */}
              <section>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="text-xl font-semibold">
                    Shipping address
                  </h2>
                  {user && (
                    <button
                      type="button"
                      onClick={() => setShowAddresses(true)}
                      className="text-xs font-semibold text-[#a65d42] underline underline-offset-4 hover:text-black"
                    >
                      Manage saved addresses
                    </button>
                  )}
                </div>

                {user && (
                  <div className="mt-6">
                    {addressesLoading ? (
                      <p className="border border-black/10 bg-white p-4 text-sm text-neutral-500">
                        Loading your saved addresses...
                      </p>
                    ) : savedAddresses.length > 0 ? (
                      <div className="grid gap-3">
                        <label className="text-xs font-semibold">
                          Choose a saved address
                        </label>
                        {savedAddresses.map((address) => (
                          <label
                            key={address.id}
                            className={`flex cursor-pointer items-start gap-3 border p-4 transition ${selectedAddressId === address.id ? 'border-[#a65d42] bg-[#a65d42]/5' : 'border-black/10 bg-white hover:border-black/30'}`}
                          >
                            <input
                              type="radio"
                              name="savedAddress"
                              checked={selectedAddressId === address.id}
                              onChange={() => selectSavedAddress(address.id)}
                              className="mt-1 accent-[#a65d42]"
                            />
                            <span className="min-w-0 text-sm">
                              <span className="flex flex-wrap items-center gap-2 font-semibold">
                                {address.address_type || 'Address'}
                                {address.is_default && (
                                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#a65d42]">
                                    Default
                                  </span>
                                )}
                              </span>
                              <span className="mt-1 block text-xs leading-5 text-neutral-500">
                                {address.full_name} · {address.phone}<br />
                                {address.address_line}, {address.city}, {address.state} - {address.pincode}
                              </span>
                            </span>
                          </label>
                        ))}
                        <p className="text-xs text-neutral-500">
                          You can still edit the selected address in the fields below for this demo checkout.
                        </p>
                      </div>
                    ) : (
                      <div className="border border-dashed border-black/20 bg-white p-4">
                        <p className="text-sm text-neutral-600">
                          You have no saved addresses yet. Add one to your address book for faster checkout.
                        </p>
                        <button
                          type="button"
                          onClick={() => setShowAddresses(true)}
                          className="mt-3 text-xs font-bold uppercase tracking-wider text-[#a65d42] underline underline-offset-4"
                        >
                          Add a delivery address
                        </button>
                      </div>
                    )}
                  </div>
                )}

                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label className="mb-2 block text-xs font-semibold">
                      House number and street address *
                    </label>
                    <input
                      required
                      autoComplete="street-address"
                      value={customer.address}
                      onChange={(e) =>
                        updateCustomer('address', e.target.value)
                      }
                      placeholder="House number, street, locality"
                      className="w-full border border-black/15 bg-white px-4 py-4 text-sm outline-none focus:border-black"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-xs font-semibold">
                      City *
                    </label>
                    <input
                      required
                      autoComplete="address-level2"
                      value={customer.city}
                      onChange={(e) =>
                        updateCustomer('city', e.target.value)
                      }
                      placeholder="Enter city"
                      className="w-full border border-black/15 bg-white px-4 py-4 text-sm outline-none focus:border-black"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-xs font-semibold">
                      State *
                    </label>
                    <select
                      required
                      autoComplete="address-level1"
                      value={customer.state}
                      onChange={(e) =>
                        updateCustomer('state', e.target.value)
                      }
                      className="w-full border border-black/15 bg-white px-4 py-4 text-sm outline-none focus:border-black"
                    >
                      <option value="West Bengal">West Bengal</option>
                      <option value="Maharashtra">Maharashtra</option>
                      <option value="Delhi">Delhi</option>
                      <option value="Karnataka">Karnataka</option>
                      <option value="Uttar Pradesh">Uttar Pradesh</option>
                      <option value="Bihar">Bihar</option>
                      <option value="Jharkhand">Jharkhand</option>
                      <option value="Odisha">Odisha</option>
                      <option value="Tamil Nadu">Tamil Nadu</option>
                      <option value="Telangana">Telangana</option>
                      <option value="Gujarat">Gujarat</option>
                      <option value="Rajasthan">Rajasthan</option>
                      <option value="Kerala">Kerala</option>
                      <option value="Punjab">Punjab</option>
                      <option value="Haryana">Haryana</option>
                      <option value="Assam">Assam</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-2 block text-xs font-semibold">
                      PIN code *
                    </label>
                    <input
                      required
                      type="text"
                      inputMode="numeric"
                      pattern="[0-9]{6}"
                      maxLength={6}
                      autoComplete="postal-code"
                      value={customer.pincode}
                      onChange={(e) =>
                        updateCustomer(
                          'pincode',
                          e.target.value.replace(/\D/g, ''),
                        )
                      }
                      placeholder="6-digit PIN code"
                      className="w-full border border-black/15 bg-white px-4 py-4 text-sm outline-none focus:border-black"
                    />
                  </div>
                </div>
              </section>

              {/* PAYMENT METHOD */}
              <section>
                <h2 className="text-xl font-semibold">
                  Payment method
                </h2>

                <div className="mt-6 space-y-4">
                  <label className="flex cursor-pointer items-start gap-4 border border-black/15 bg-white p-5">
                    <input
                      type="radio"
                      name="payment"
                      value="cod"
                      checked={paymentMethod === 'cod'}
                      onChange={(e) =>
                        setPaymentMethod(e.target.value)
                      }
                      className="mt-1 accent-black"
                    />

                    <div>
                      <p className="text-sm font-semibold">
                        Cash on Delivery
                      </p>
                      <p className="mt-1 text-xs text-neutral-500">
                        Pay when your order arrives.
                      </p>
                    </div>
                  </label>

                  <label className="flex cursor-pointer items-start gap-4 border border-black/15 bg-white p-5">
                    <input
                      type="radio"
                      name="payment"
                      value="upi"
                      checked={paymentMethod === 'upi'}
                      onChange={(e) =>
                        setPaymentMethod(e.target.value)
                      }
                      className="mt-1 accent-black"
                    />

                    <div>
                      <p className="text-sm font-semibold">
                        UPI / Online Payment (Demo)
                      </p>
                      <p className="mt-1 text-xs text-neutral-500">
                        Online payment integration will be added later.
                      </p>
                    </div>
                  </label>
                </div>
              </section>
            </div>

            {/* ORDER SUMMARY */}
            <aside className="h-fit border border-black/10 bg-white p-6 md:p-8">
              <h2 className="text-lg font-semibold">
                Your order
              </h2>

              <div className="mt-6 space-y-5">
                {cartItems.map((item) => (
                  <div
                    key={`${item.product.id}-${item.size}`}
                    className="flex gap-4"
                  >
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="h-20 w-16 object-cover"
                    />

                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold">
                        {item.product.name}
                      </p>

                      <p className="mt-1 text-xs text-neutral-500">
                        Qty: {item.quantity}
                        {item.size && ` · UK ${item.size}`}
                      </p>

                      <p className="mt-2 text-sm font-semibold">
                        ₹
                        {(
                          item.product.price * item.quantity
                        ).toLocaleString('en-IN')}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-7 space-y-4 border-t border-black/10 pt-6 text-sm">
                <div className="flex justify-between">
                  <span className="text-neutral-500">Subtotal</span>
                  <span>₹{subtotal.toLocaleString('en-IN')}</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-neutral-500">Delivery</span>
                  <span>
                    {deliveryCharge === 0
                      ? 'FREE'
                      : `₹${deliveryCharge}`}
                  </span>
                </div>

                <div className="flex justify-between border-t border-black/10 pt-5">
                  <span className="font-semibold">Total</span>
                  <span className="text-lg font-bold">
                    ₹{totalAmount.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>

              {orderError && (
                <p role="alert" className="mt-5 text-sm leading-6 text-red-600">
                  {orderError}
                </p>
              )}

              <button
                type="submit"
                disabled={cartItems.length === 0 || isPlacingOrder}
                className="mt-8 w-full bg-[#171717] py-5 text-[10px] font-bold uppercase tracking-[0.2em] text-white transition hover:bg-[#a65d42] disabled:cursor-not-allowed disabled:bg-neutral-400"
              >
                {isPlacingOrder ? 'Saving your order...' : 'Place order'}
              </button>

              <p className="mt-5 text-center text-[10px] leading-5 text-neutral-400">
                Your order details will be saved securely. Online payment is not yet connected.
              </p>
            </aside>
          </form>
        </main>
      </div>
    )
  }

  // CART PAGE
  if (isCartOpen) {
    return (
      <div className="min-h-screen bg-[#faf9f6] text-[#171717]">
        <header className="flex h-20 items-center justify-between border-b border-black/10 px-6 md:px-12">
          <button
            onClick={goToShop}
            className="text-xs font-bold uppercase tracking-wider hover:text-[#a65d42]"
          >
            ← Continue shopping
          </button>

          <button
            onClick={goToShop}
            className="text-3xl font-black tracking-[-0.08em]"
          >
            VYRO<span className="text-[#a65d42]">.</span>
          </button>

          <ShoppingBag size={22} />
        </header>

        <main className="mx-auto max-w-7xl px-6 py-12 md:px-12 md:py-20">
          <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#a65d42]">
            Your selection
          </p>

          <h1 className="mt-3 text-4xl font-semibold tracking-tight">
            Shopping Bag
          </h1>

          <p className="mt-3 text-sm text-neutral-500">
            {cartCount} item(s) in your bag
          </p>

          {cartItems.length === 0 ? (
            <div className="py-24 text-center">
              <ShoppingBag
                size={45}
                strokeWidth={1.2}
                className="mx-auto text-neutral-400"
              />

              <h2 className="mt-6 text-2xl font-semibold">
                Your bag is empty
              </h2>

              <p className="mt-3 text-sm text-neutral-500">
                Looks like you haven't added anything yet.
              </p>

              <button
                onClick={goToShop}
                className="mt-8 bg-[#171717] px-8 py-4 text-xs font-bold uppercase tracking-wider text-white"
              >
                Explore collection
              </button>
            </div>
          ) : (
            <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_360px]">
              <div>
                <div className="hidden grid-cols-[1fr_110px_120px] border-b border-black/10 pb-4 text-[10px] font-bold uppercase tracking-wider text-neutral-500 sm:grid">
                  <span>Product</span>
                  <span>Quantity</span>
                  <span className="text-right">Total</span>
                </div>

                <div className="divide-y divide-black/10">
                  {cartItems.map((item) => (
                    <div
                      key={`${item.product.id}-${item.size}`}
                      className="grid gap-5 py-7 sm:grid-cols-[1fr_110px_120px] sm:items-center"
                    >
                      <div className="flex gap-5">
                        <button
                          onClick={() => openProduct(item.product)}
                          className="h-28 w-24 shrink-0 overflow-hidden bg-white"
                        >
                          <img
                            src={item.product.image}
                            alt={item.product.name}
                            className="h-full w-full object-cover"
                          />
                        </button>

                        <div className="flex flex-col justify-center">
                          <p className="text-sm font-semibold">
                            {item.product.name}
                          </p>

                          <p className="mt-2 text-xs text-neutral-500">
                            {item.product.category}
                          </p>

                          {item.size && (
                            <p className="mt-1 text-xs text-neutral-500">
                              UK Size: {item.size}
                            </p>
                          )}

                          <p className="mt-2 text-sm font-semibold">
                            ₹{item.product.price.toLocaleString('en-IN')}
                          </p>

                          <button
                            onClick={() =>
                              removeFromCart(item.product.id, item.size)
                            }
                            className="mt-3 w-fit text-[10px] font-bold uppercase tracking-wider text-[#a65d42] hover:underline"
                          >
                            Remove
                          </button>
                        </div>
                      </div>

                      <div className="flex items-center gap-4">
                        <span className="text-[10px] uppercase text-neutral-500 sm:hidden">
                          Quantity
                        </span>

                        <div className="flex items-center border border-black/20">
                          <button
                            onClick={() =>
                              updateCartQuantity(
                                item.product.id,
                                item.size,
                                -1,
                              )
                            }
                            className="px-3 py-2"
                          >
                            −
                          </button>

                          <span className="min-w-8 text-center text-xs">
                            {item.quantity}
                          </span>

                          <button
                            onClick={() =>
                              updateCartQuantity(
                                item.product.id,
                                item.size,
                                1,
                              )
                            }
                            className="px-3 py-2"
                          >
                            +
                          </button>
                        </div>
                      </div>

                      <div className="text-left sm:text-right">
                        <span className="text-sm font-semibold">
                          ₹
                          {(
                            item.product.price * item.quantity
                          ).toLocaleString('en-IN')}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                <button
                  onClick={goToShop}
                  className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider hover:text-[#a65d42]"
                >
                  <ArrowRight size={15} className="rotate-180" />
                  Continue shopping
                </button>
              </div>

              <aside className="h-fit border border-black/10 bg-white p-6 md:p-8">
                <h2 className="text-lg font-semibold">
                  Order Summary
                </h2>

                <div className="mt-8 space-y-5 text-sm">
                  <div className="flex justify-between">
                    <span className="text-neutral-500">Subtotal</span>
                    <span>₹{subtotal.toLocaleString('en-IN')}</span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-neutral-500">Delivery</span>
                    <span>
                      {deliveryCharge === 0
                        ? 'FREE'
                        : `₹${deliveryCharge}`}
                    </span>
                  </div>

                  <div className="border-t border-black/10 pt-5">
                    <div className="flex justify-between">
                      <span className="font-semibold">Total</span>
                      <span className="text-lg font-bold">
                        ₹{totalAmount.toLocaleString('en-IN')}
                      </span>
                    </div>
                  </div>
                </div>

                <p className="mt-6 text-[10px] leading-5 text-neutral-500">
                  Free delivery on orders of ₹999 or more.
                </p>

                <button
                  onClick={() => {
                    setIsCartOpen(false)
                    setIsCheckoutOpen(true)
                    window.scrollTo({ top: 0, behavior: 'smooth' })
                  }}
                  className="mt-8 w-full bg-[#171717] py-5 text-[10px] font-bold uppercase tracking-[0.2em] text-white transition hover:bg-[#a65d42]"
                >
                  Proceed to checkout
                </button>
              </aside>
            </div>
          )}
        </main>
      </div>
    )
  }

  // PRODUCT DETAILS PAGE
  if (selectedProduct) {
    return (
      <div className="min-h-screen bg-[#faf9f6] text-[#171717]">
        <header className="flex h-20 items-center justify-between border-b border-black/10 px-6 md:px-12">
          <button
            onClick={() => setSelectedProduct(null)}
            className="text-xs font-bold uppercase tracking-wider hover:text-[#a65d42]"
          >
            ← Back to shop
          </button>

          <button
            onClick={goToShop}
            className="text-3xl font-black tracking-[-0.08em]"
          >
            VYRO<span className="text-[#a65d42]">.</span>
          </button>

          <button
            onClick={() => {
              setSelectedProduct(null)
              setIsCartOpen(true)
            }}
            className="relative"
            aria-label="Open shopping bag"
          >
            <ShoppingBag size={22} />
            {cartCount > 0 && (
              <span className="absolute -right-3 -top-3 flex h-5 w-5 items-center justify-center rounded-full bg-[#a65d42] text-[10px] text-white">
                {cartCount}
              </span>
            )}
          </button>
        </header>

        <main className="mx-auto grid max-w-6xl gap-12 px-6 py-12 md:grid-cols-2 md:py-20">
          <div className="overflow-hidden bg-white">
            <img
              src={selectedProduct.image}
              alt={selectedProduct.name}
              className="aspect-[4/5] h-full w-full object-cover"
            />
          </div>

          <div className="flex flex-col justify-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#a65d42]">
              {selectedProduct.category}
            </p>

            <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
              {selectedProduct.name}
            </h2>

            <p className="mt-5 text-2xl font-semibold">
              ₹{selectedProduct.price.toLocaleString('en-IN')}
            </p>

            <p className="mt-6 text-sm leading-7 text-neutral-500">
              Discover the VYRO collection. Designed for everyday
              style, comfort and expression. Make every step count
              with thoughtfully selected essentials.
            </p>

            {isFootwear && (
              <div className="mt-9">
                <p className="mb-4 text-xs font-bold uppercase tracking-wider">
                  Select your size (UK)
                </p>

                <div className="flex flex-wrap gap-3">
                  {[6, 7, 8, 9, 10].map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(String(size))}
                      className={`h-12 w-12 border text-sm transition ${
                        selectedSize === String(size)
                          ? 'border-black bg-black text-white'
                          : 'border-black/20 hover:border-black'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-9">
              <p className="mb-4 text-xs font-bold uppercase tracking-wider">
                Quantity
              </p>

              <div className="flex w-fit items-center border border-black/20">
                <button
                  onClick={() =>
                    setQuantity((q) => Math.max(1, q - 1))
                  }
                  className="px-4 py-3"
                >
                  −
                </button>

                <span className="min-w-10 text-center text-sm">
                  {quantity}
                </span>

                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  className="px-4 py-3"
                >
                  +
                </button>
              </div>
            </div>

            <button
              disabled={Boolean(isFootwear && !selectedSize)}
              onClick={() => addToBag(quantity)}
              className="mt-9 w-full bg-[#171717] px-6 py-5 text-xs font-bold uppercase tracking-[0.2em] text-white transition hover:bg-[#a65d42] disabled:cursor-not-allowed disabled:bg-neutral-400"
            >
              {isFootwear && !selectedSize
                ? 'Select a size'
                : 'Add to bag'}
            </button>

            <button
              onClick={() => toggleWishlist(selectedProduct.id)}
              className="mt-4 flex items-center justify-center gap-2 border border-black/20 py-4 text-xs font-semibold uppercase tracking-wider"
            >
              <Heart
                size={17}
                fill={
                  wishlist.includes(selectedProduct.id)
                    ? '#a65d42'
                    : 'none'
                }
                color={
                  wishlist.includes(selectedProduct.id)
                    ? '#a65d42'
                    : 'currentColor'
                }
              />
              {wishlist.includes(selectedProduct.id)
                ? 'Wishlisted'
                : 'Add to wishlist'}
            </button>
          </div>
        </main>
      </div>
    )
  }

  // MAIN STOREFRONT
  return (
    <div className="min-h-screen bg-[#faf9f6] text-[#171717]">
      {/* ANNOUNCEMENT BAR */}
      <div className="bg-[#171717] px-4 py-2 text-center text-[10px] font-medium uppercase tracking-[0.2em] text-white">
        Welcome to VYRO — Move Beyond Ordinary.
      </div>

      {/* NAVBAR */}
      <nav className="sticky top-0 z-40 border-b border-black/10 bg-[#faf9f6]/95 backdrop-blur">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 md:px-12">
          <button
            onClick={goToShop}
            className="text-3xl font-black tracking-[-0.08em]"
          >
            VYRO<span className="text-[#a65d42]">.</span>
          </button>

          <div className="hidden items-center gap-10 md:flex">
            <a href="#home" className="text-xs font-semibold uppercase tracking-wider hover:text-[#a65d42]">Home</a>
            <a href="#categories" className="text-xs font-semibold uppercase tracking-wider hover:text-[#a65d42]">Categories</a>
            <a href="#shop" className="text-xs font-semibold uppercase tracking-wider hover:text-[#a65d42]">Shop</a>
            <a href="#story" className="text-xs font-semibold uppercase tracking-wider hover:text-[#a65d42]">Our Story</a>
          </div>

          <div className="flex items-center gap-5">
            <button
              onClick={() => {
                if (user) {
                  setShowAccount(true)
                } else {
                  setShowAuth(true)
                }
                window.scrollTo({ top: 0, behavior: 'smooth' })
              }}
              className="relative"
              aria-label="My account"
              title={user ? user.email ?? 'My account' : 'Login / Register'}
            >
              <UserRound size={20} strokeWidth={1.6} />
            </button>

            <button
              onClick={() =>
                document.getElementById('shop')?.scrollIntoView({
                  behavior: 'smooth',
                })
              }
              aria-label="Search products"
            >
              <Search size={20} strokeWidth={1.6} />
            </button>

            <button
              onClick={() =>
                alert(`You have ${wishlist.length} wishlist items.`)
              }
              className="relative"
              aria-label="Wishlist"
            >
              <Heart size={20} strokeWidth={1.6} />
              {wishlist.length > 0 && (
                <span className="absolute -right-3 -top-3 flex h-5 w-5 items-center justify-center rounded-full bg-[#a65d42] text-[10px] text-white">
                  {wishlist.length}
                </span>
              )}
            </button>

            <button
              onClick={() => {
                setIsCartOpen(true)
                window.scrollTo({ top: 0, behavior: 'smooth' })
              }}
              className="relative"
              aria-label="Shopping bag"
            >
              <ShoppingBag size={21} strokeWidth={1.6} />
              {cartCount > 0 && (
                <span className="absolute -right-3 -top-3 flex h-5 w-5 items-center justify-center rounded-full bg-[#a65d42] text-[10px] text-white">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={23} /> : <Menu size={23} />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-black/10 bg-[#faf9f6] px-6 py-6 md:hidden">
            {['Home', 'Categories', 'Shop', 'Our Story'].map((item) => (
              <a
                key={item}
                href={
                  item === 'Home'
                    ? '#home'
                    : item === 'Categories'
                      ? '#categories'
                      : item === 'Shop'
                        ? '#shop'
                        : '#story'
                }
                onClick={() => setMobileMenuOpen(false)}
                className="block border-b border-black/10 py-4 text-xs font-semibold uppercase tracking-wider"
              >
                {item}
              </a>
            ))}
          </div>
        )}
      </nav>

      {/* HERO */}
      <section
        id="home"
        className="relative flex min-h-[580px] items-center overflow-hidden bg-[#292724] md:min-h-[680px]"
      >
        <img
          src="https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?w=1800"
          alt="VYRO footwear collection"
          className="absolute inset-0 h-full w-full object-cover opacity-55"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/35 to-transparent" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-24 text-white md:px-12">
          <p className="mb-6 text-[10px] font-bold uppercase tracking-[0.35em] text-[#d9a38b]">
            The new collection / 2026
          </p>

          <h1 className="max-w-3xl text-5xl font-semibold leading-[1.08] tracking-tight sm:text-6xl md:text-8xl">
            Move Beyond
            <br />
            Ordinary<span className="text-[#c18469]">.</span>
          </h1>

          <p className="mt-7 max-w-md text-sm leading-7 text-white/75">
            Discover everyday essentials designed to define your style.
            Explore the VYRO collection.
          </p>

          <a
            href="#shop"
            className="mt-10 inline-flex items-center gap-5 bg-white px-8 py-5 text-[10px] font-bold uppercase tracking-[0.2em] text-black transition hover:bg-[#c18469] hover:text-white"
          >
            Explore Collection <ArrowRight size={16} />
          </a>
        </div>
      </section>

      {/* INTRO */}
      <section className="mx-auto max-w-7xl px-6 py-20 text-center md:px-12 md:py-28">
        <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#a65d42]">
          Welcome to VYRO
        </p>

        <h2 className="mx-auto mt-6 max-w-3xl text-3xl font-medium leading-tight tracking-tight sm:text-4xl md:text-5xl">
          Style is not what you wear.
          <br />
          It is how you move.
        </h2>

        <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-neutral-500">
          We believe in timeless design, everyday comfort and details
          that make a difference. Find your next favourite.
        </p>
      </section>

      {/* CATEGORIES */}
      <section id="categories" className="mx-auto max-w-7xl px-6 pb-24 md:px-12">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#a65d42]">
              Explore
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Shop by category
            </h2>
          </div>

          <a href="#shop" className="hidden items-center gap-2 text-xs font-semibold uppercase tracking-wider sm:flex">
            View all <ArrowRight size={15} />
          </a>
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {categories.map((category) => (
            <button
              key={category.name}
              onClick={() => {
                setSelectedCategory(category.name)
                document.getElementById('shop')?.scrollIntoView({
                  behavior: 'smooth',
                })
              }}
              className="group text-left"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-neutral-200">
                <img
                  src={category.image}
                  alt={category.name}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/10 transition group-hover:bg-black/25" />
              </div>

              <div className="mt-4 flex items-center justify-between">
                <h3 className="text-sm font-semibold">{category.name}</h3>
                <ArrowRight size={16} className="transition group-hover:translate-x-1" />
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* SHOP */}
      <section id="shop" className="bg-[#f1efeb] px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10">
            <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#a65d42]">
              The VYRO edit
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Discover our collection
            </h2>
            <p className="mt-3 text-sm text-neutral-500">
              Find something that moves with you.
            </p>
          </div>

          <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2">
              {['All', ...categories.map((c) => c.name)].map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-5 py-3 text-[10px] font-bold uppercase tracking-wider transition ${
                    selectedCategory === category
                      ? 'bg-[#171717] text-white'
                      : 'border border-black/15 hover:border-black'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="flex items-center gap-2 border border-black/15 bg-[#faf9f6] px-4 py-3">
                <Search size={16} />
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-transparent text-xs outline-none sm:w-48"
                />
              </div>

              <select
                value={sortOption}
                onChange={(e) => setSortOption(e.target.value)}
                className="border border-black/15 bg-[#faf9f6] px-4 py-3 text-xs outline-none"
              >
                <option value="featured">Featured</option>
                <option value="low-high">Price: Low to High</option>
                <option value="high-low">Price: High to Low</option>
              </select>
            </div>
          </div>

          <div className="mb-6 text-xs text-neutral-500">
            Showing {filteredProducts.length} products
          </div>

          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-2 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">
              {filteredProducts.map((product) => (
                <div key={product.id} className="group">
                  <div className="relative aspect-[4/5] overflow-hidden bg-white">
                    <button
                      onClick={() => openProduct(product)}
                      className="h-full w-full"
                      aria-label={`View ${product.name}`}
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                      />
                    </button>

                    {product.tag && (
                      <span className="absolute left-3 top-3 bg-[#faf9f6] px-3 py-2 text-[8px] font-bold tracking-wider sm:text-[9px]">
                        {product.tag}
                      </span>
                    )}

                    <button
                      onClick={() => toggleWishlist(product.id)}
                      className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#faf9f6]"
                      aria-label="Toggle wishlist"
                    >
                      <Heart
                        size={17}
                        fill={wishlist.includes(product.id) ? '#a65d42' : 'none'}
                        color={wishlist.includes(product.id) ? '#a65d42' : 'currentColor'}
                      />
                    </button>

                    <button
                      onClick={() => openProduct(product)}
                      className="absolute bottom-0 left-0 w-full translate-y-full bg-[#171717] py-4 text-[9px] font-bold uppercase tracking-[0.2em] text-white transition group-hover:translate-y-0"
                    >
                      View product
                    </button>
                  </div>

                  <div className="mt-4 flex items-start justify-between gap-2">
                    <div>
                      <button
                        onClick={() => openProduct(product)}
                        className="text-left text-xs font-semibold hover:underline sm:text-sm"
                      >
                        {product.name}
                      </button>
                      <p className="mt-1 text-[10px] text-neutral-500">
                        {product.category}
                      </p>
                    </div>

                    <p className="text-xs font-semibold sm:text-sm">
                      ₹{product.price.toLocaleString('en-IN')}
                    </p>
                  </div>

                  <button
                    onClick={() => openProduct(product)}
                    className="mt-3 w-full border border-black/20 py-3 text-[9px] font-bold uppercase tracking-wider transition hover:bg-[#171717] hover:text-white"
                  >
                    Select options
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-20 text-center">
              <Search size={30} className="mx-auto text-neutral-400" />
              <h3 className="mt-5 text-xl font-semibold">
                No products found
              </h3>
              <p className="mt-2 text-sm text-neutral-500">
                Try another search or category.
              </p>
              <button
                onClick={() => {
                  setSearchQuery('')
                  setSelectedCategory('All')
                }}
                className="mt-6 bg-[#171717] px-7 py-4 text-[10px] font-bold uppercase tracking-wider text-white"
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* BRAND STORY */}
      <section
        id="story"
        className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 md:grid-cols-2 md:px-12 md:py-32"
      >
        <div>
          <img
            src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=1000"
            alt="VYRO style collection"
            className="aspect-[4/5] w-full object-cover"
          />
        </div>

        <div className="max-w-lg">
          <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#a65d42]">
            Our philosophy
          </p>

          <h2 className="mt-6 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
            Made for the way you move.
          </h2>

          <p className="mt-7 text-sm leading-8 text-neutral-500">
            VYRO is built around a simple idea: personal style should
            feel effortless. We bring together modern design and
            everyday essentials to help you express yourself.
          </p>

          <a
            href="#shop"
            className="mt-9 inline-flex items-center gap-4 border-b border-black pb-3 text-[10px] font-bold uppercase tracking-[0.2em]"
          >
            Discover VYRO <ArrowRight size={16} />
          </a>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="border-y border-black/10 bg-[#f1efeb] px-6 py-14 md:px-12">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 sm:grid-cols-3">
          <div className="flex items-center justify-center gap-4">
            <Truck size={27} strokeWidth={1.3} />
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider">
                Delivery
              </h3>
              <p className="mt-1 text-xs text-neutral-500">
                Delivery information at checkout
              </p>
            </div>
          </div>

          <div className="flex items-center justify-center gap-4">
            <ShieldCheck size={27} strokeWidth={1.3} />
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider">
                Secure shopping
              </h3>
              <p className="mt-1 text-xs text-neutral-500">
                A secure shopping experience
              </p>
            </div>
          </div>

          <div className="flex items-center justify-center gap-4">
            <RefreshCw size={27} strokeWidth={1.3} />
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider">
                Customer support
              </h3>
              <p className="mt-1 text-xs text-neutral-500">
                We're here to help
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#171717] px-6 py-16 text-white md:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 sm:grid-cols-2 md:grid-cols-3">
            <div>
              <h2 className="text-4xl font-black tracking-[-0.08em]">
                VYRO<span className="text-[#c18469]">.</span>
              </h2>
              <p className="mt-5 max-w-xs text-xs leading-7 text-white/50">
                Move Beyond Ordinary. Discover everyday essentials
                designed for modern lifestyles.
              </p>
            </div>

            <div>
              <h3 className="text-[10px] font-bold uppercase tracking-[0.2em]">
                Explore
              </h3>
              <div className="mt-6 space-y-4 text-xs text-white/50">
                <a href="#home" className="block hover:text-white">Home</a>
                <a href="#categories" className="block hover:text-white">Categories</a>
                <a href="#shop" className="block hover:text-white">Shop</a>
                <a href="#story" className="block hover:text-white">Our Story</a>
              </div>
            </div>

            <div>
              <h3 className="text-[10px] font-bold uppercase tracking-[0.2em]">
                Categories
              </h3>
              <div className="mt-6 space-y-4 text-xs text-white/50">
                {categories.map((category) => (
                  <button
                    key={category.name}
                    onClick={() => {
                      setSelectedCategory(category.name)
                      document.getElementById('shop')?.scrollIntoView({
                        behavior: 'smooth',
                      })
                    }}
                    className="block hover:text-white"
                  >
                    {category.name}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-16 flex flex-col justify-between gap-4 border-t border-white/10 pt-7 text-[10px] text-white/40 sm:flex-row">
            <p>© 2026 VYRO. All rights reserved.</p>
            <p>Move Beyond Ordinary.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Storefront />} />
      <Route path="/admin" element={<Admin />} />
      <Route path="*" element={<Storefront />} />
    </Routes>
  )
}

export default App
