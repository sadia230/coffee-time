function submitOrder(event) {
  event.preventDefault(); // prevent reload

  const name = document.getElementById('name').value;
  const address = document.getElementById('address').value;
  const item = document.getElementById('item').value;
  const note = document.getElementById('note').value;

  alert(`🎂 Thank you, ${name}!\nWe've received your order for "${item}".\nNote: ${note || "No special instructions."}\n📍 Location: Your parcel can be received at your city: ${address}`);
}
