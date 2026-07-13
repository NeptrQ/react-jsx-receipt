import "./App.css";

function App() {
  return (
    <div className="App">
      <h1>Receipt</h1>

      <hr />

      <p><strong>Store:</strong> ABC Mart</p>
      <p><strong>Date:</strong> 13 July 2026</p>

      <table style={{ margin: "0 auto" }}>
        <thead>
          <tr>
            <th>Item</th>
            <th>Qty</th>
            <th>Price</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td>Milk</td>
            <td>2</td>
            <td>$4.00</td>
          </tr>

          <tr>
            <td>Bread</td>
            <td>1</td>
            <td>$2.50</td>
          </tr>

          <tr>
            <td>Eggs</td>
            <td>1</td>
            <td>$3.00</td>
          </tr>
        </tbody>
      </table>

      <hr />

      <h3>Total: $9.50</h3>

      <p>Thank you for shopping!</p>
    </div>
  );
}

export default App;