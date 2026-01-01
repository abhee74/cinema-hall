import "./App.css";
import CinemaSeatBooking from "./components/CinemaSeatBooking";

function App() {
  return (
    <CinemaSeatBooking
      layout={{
        rows: 8,
        seatsPerRow: 12,
        aisleposition: 6,
      }}
      seatTypes={{
        regular: { name: "Regular", price: 150, rows: [0, 1, 2] },
        premium: { name: "Premium", price: 250, rows: [3, 4, 5] },
        vip: { name: "Vip", price: 350, rows: [6, 7] },
      }}
      bookedSeats={["c2", "c4"]}
      onBookingComplete={(booking) => console.log(booking)}
    />
  );
}

export default App;
