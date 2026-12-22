<div id="food-order-app"></div>

<script src="https://unpkg.com/react@18/umd/react.production.min.js"></script>
<script src="https://unpkg.com/react-dom@18/umd/react-dom.production.min.js"></script>
<script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>

<style>
#food-order-app {
    font-family: Arial, sans-serif;
    color: #292929;
}

#food-order-app * {
    box-sizing: border-box;
}

#food-order-app .app {
    max-width: 950px;
    margin: 20px auto;
    border: 1px solid #ddd;
    border-radius: 14px;
    overflow: hidden;
    background: white;
}

#food-order-app .header {
    background: #242424;
    color: white;
    text-align: center;
    padding: 25px;
}

#food-order-app .header h2 {
    margin: 0 0 8px;
}

#food-order-app .nav {
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
    gap: 10px;
    padding: 15px;
    background: #f5f5f5;
}

#food-order-app button {
    padding: 11px 17px;
    border: none;
    border-radius: 7px;
    background: #e87925;
    color: white;
    font-weight: bold;
    cursor: pointer;
}

#food-order-app button:hover {
    opacity: .85;
}

#food-order-app .nav button {
    background: transparent;
    color: #333;
    border: 1px solid #ddd;
}

#food-order-app .nav button.active {
    background: #e87925;
    color: white;
}

#food-order-app .content {
    padding: 25px;
    min-height: 390px;
}

#food-order-app .home {
    text-align: center;
    padding: 35px 15px;
}

#food-order-app .home p {
    color: #777;
    line-height: 1.7;
}

#food-order-app .menu {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 13px;
    margin: 25px 0;
}

#food-order-app .menu-item {
    padding: 18px 8px;
    border: 1px solid #eee;
    border-radius: 10px;
    background: #fffaf5;
}

#food-order-app .menu-item strong {
    display: block;
    margin: 8px 0;
}

#food-order-app .form {
    max-width: 550px;
    margin: auto;
}

#food-order-app label {
    display: block;
    font-weight: bold;
    margin: 18px 0 8px;
}

#food-order-app input,
#food-order-app select {
    width: 100%;
    padding: 12px;
    border: 1px solid #ccc;
    border-radius: 7px;
    background: white;
    color: #222;
    font-size: 15px;
}

#food-order-app .total {
    display: flex;
    justify-content: space-between;
    padding: 15px;
    margin: 20px 0;
    background: #fff1e5;
    border-radius: 8px;
}

#food-order-app .submit {
    width: 100%;
}

#food-order-app .success {
    max-width: 550px;
    margin: 20px auto;
    padding: 22px;
    background: #ecfdf3;
    border: 1px solid #a7e8be;
    border-radius: 12px;
}

#food-order-app .success h3 {
    color: #15803d;
}

#food-order-app .detail {
    display: flex;
    justify-content: space-between;
    gap: 12px;
    padding: 12px 0;
    border-bottom: 1px solid #d5eadb;
}

#food-order-app .table-wrap {
    overflow-x: auto;
    margin-top: 20px;
}

#food-order-app table {
    width: 100%;
    min-width: 650px;
    border-collapse: collapse;
    text-align: left;
}

#food-order-app th {
    background: #242424;
    color: white;
    padding: 14px 12px;
}

#food-order-app td {
    padding: 13px 12px;
    border-bottom: 1px solid #eee;
}

#food-order-app tbody tr:nth-child(even) {
    background: #f8f8f8;
}

#food-order-app .empty {
    text-align: center;
    padding: 45px 10px;
    color: #777;
}

#food-order-app .footer {
    text-align: center;
    background: #f5f5f5;
    color: #777;
    padding: 15px;
    font-size: 12px;
}

#food-order-app .count {
    color: #777;
    margin-top: 10px;
}

@media(max-width: 550px) {
    #food-order-app .menu {
        grid-template-columns: repeat(2, 1fr);
    }

    #food-order-app .content {
        padding: 17px;
    }
}
</style>

<script type="text/babel">

function App() {

    const [page, setPage] = React.useState("home");

    const [customer, setCustomer] = React.useState("");
    const [food, setFood] = React.useState("Pizza");
    const [quantity, setQuantity] = React.useState(1);

    const [orders, setOrders] = React.useState([]);
    const [confirmation, setConfirmation] = React.useState(null);

    const menu = {
        Pizza: 180,
        Burger: 120,
        Pasta: 150,
        Sandwich: 100,
        Biryani: 200,
        "French Fries": 90
    };

    const icons = {
        Pizza: "🍕",
        Burger: "🍔",
        Pasta: "🍝",
        Sandwich: "🥪",
        Biryani: "🍛",
        "French Fries": "🍟"
    };

    const total = menu[food] * Number(quantity);

    function placeOrder(e) {
        e.preventDefault();

        const newOrder = {
            id: orders.length + 1,
            customer: customer.trim(),
            food: food,
            quantity: Number(quantity),
            price: menu[food],
            total: total
        };

        setOrders([...orders, newOrder]);
        setConfirmation(newOrder);

        setCustomer("");
        setFood("Pizza");
        setQuantity(1);
    }

    return (
        <div className="app">

            <header className="header">
                <h2>🍽️ Foodie Express</h2>
                <p>Delicious Food, Happy Moments!</p>
            </header>

            <nav className="nav">

                <button
                    className={page === "home" ? "active" : ""}
                    onClick={() => setPage("home")}>
                    Home
                </button>

                <button
                    className={page === "order" ? "active" : ""}
                    onClick={() => {
                        setConfirmation(null);
                        setPage("order");
                    }}>
                    Order Food
                </button>

                <button
                    className={page === "all" ? "active" : ""}
                    onClick={() => setPage("all")}>
                    All Orders ({orders.length})
                </button>

            </nav>

            {page === "home" && (

                <section className="content home">

                    <h2>Welcome to Foodie Express!</h2>

                    <p>
                        Explore our delicious food menu and
                        order your favourite meals easily.
                    </p>

                    <div className="menu">

                        {Object.keys(menu).map(item => (

                            <div className="menu-item" key={item}>
                                <span style={{fontSize: "30px"}}>
                                    {icons[item]}
                                </span>

                                <strong>{item}</strong>

                                ₹{menu[item]}
                            </div>

                        ))}

                    </div>

                    <button onClick={() => setPage("order")}>
                        Order Now →
                    </button>

                </section>

            )}

            {page === "order" && (

                <section className="content">

                    {!confirmation ? (

                        <div className="form">

                            <h3>Place Your Order</h3>

                            <form onSubmit={placeOrder}>

                                <label>Customer Name</label>

                                <input
                                    type="text"
                                    placeholder="Enter customer name"
                                    value={customer}
                                    onChange={e =>
                                        setCustomer(e.target.value)
                                    }
                                    required
                                />

                                <label>Select Food Item</label>

                                <select
                                    value={food}
                                    onChange={e =>
                                        setFood(e.target.value)
                                    }>

                                    {Object.keys(menu).map(item => (

                                        <option key={item} value={item}>
                                            {item} - ₹{menu[item]}
                                        </option>

                                    ))}

                                </select>

                                <label>Quantity</label>

                                <input
                                    type="number"
                                    min="1"
                                    max="20"
                                    value={quantity}
                                    onChange={e =>
                                        setQuantity(e.target.value)
                                    }
                                    required
                                />

                                <div className="total">
                                    <span>Total Amount</span>
                                    <strong>₹{total}</strong>
                                </div>

                                <button className="submit" type="submit">
                                    Submit Order
                                </button>

                            </form>

                        </div>

                    ) : (

                        <div className="success">

                            <h3>✓ Order Placed Successfully!</h3>

                            <p>
                                Thank you, {confirmation.customer}!
                            </p>

                            <div className="detail">
                                <span>Order ID</span>
                                <strong>#{confirmation.id}</strong>
                            </div>

                            <div className="detail">
                                <span>Customer</span>
                                <strong>{confirmation.customer}</strong>
                            </div>

                            <div className="detail">
                                <span>Food Item</span>
                                <strong>{confirmation.food}</strong>
                            </div>

                            <div className="detail">
                                <span>Quantity</span>
                                <strong>{confirmation.quantity}</strong>
                            </div>

                            <div className="detail">
                                <span>Price per Item</span>
                                <strong>₹{confirmation.price}</strong>
                            </div>

                            <div className="detail">
                                <span>Total Amount</span>
                                <strong>₹{confirmation.total}</strong>
                            </div>

                            <br/>

                            <button onClick={() => {
                                setConfirmation(null);
                            }}>
                                Place Another Order
                            </button>

                            <button
                                style={{
                                    marginLeft: "8px",
                                    background: "#333"
                                }}
                                onClick={() => {
                                    setConfirmation(null);
                                    setPage("all");
                                }}>
                                View All Orders
                            </button>

                        </div>

                    )}

                </section>

            )}

            {page === "all" && (

                <section className="content">

                    <h3>All Customer Orders</h3>

                    <p className="count">
                        Total Orders: {orders.length}
                    </p>

                    {orders.length === 0 ? (

                        <div className="empty">
                            <h3>No Orders Yet!</h3>
                            <p>
                                Place your first food order to see
                                the order details here.
                            </p>

                            <button onClick={() => setPage("order")}>
                                Place an Order
                            </button>
                        </div>

                    ) : (

                        <div className="table-wrap">

                            <table>

                                <thead>
                                    <tr>
                                        <th>Order ID</th>
                                        <th>Customer Name</th>
                                        <th>Food Item</th>
                                        <th>Quantity</th>
                                        <th>Price</th>
                                        <th>Total</th>
                                    </tr>
                                </thead>

                                <tbody>

                                    {orders.map(order => (

                                        <tr key={order.id}>

                                            <td>#{order.id}</td>

                                            <td>{order.customer}</td>

                                            <td>
                                                {icons[order.food]} {order.food}
                                            </td>

                                            <td>{order.quantity}</td>

                                            <td>₹{order.price}</td>

                                            <td>
                                                <strong>
                                                    ₹{order.total}
                                                </strong>
                                            </td>

                                        </tr>

                                    ))}

                                </tbody>

                            </table>

                        </div>

                    )}

                </section>

            )}

            <footer className="footer">
                React.js Lab Evaluation 03 | Food Ordering System
            </footer>

        </div>
    );
}

const root = ReactDOM.createRoot(
    document.getElementById("food-order-app")
);

root.render(<App />);

</script>
