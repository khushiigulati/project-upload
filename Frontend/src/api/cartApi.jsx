
export async function getCart(token) {
  const res = await fetch("http://localhost:5000/api/cart", {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.json();
}

export async function addToCart(project_id, token, qty = 1) {
  const res = await fetch("http://localhost:5000/api/cart/add", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ project_id, qty }),
  });
  return res.json();
}

export async function updateCartItem(itemId, qty, token) {
  const res = await fetch(`http://localhost:5000/api/cart/${itemId}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ qty }),
  });
  return res.json();
}

export async function removeFromCart(itemId, token) {
  const res = await fetch(`http://localhost:5000/api/cart/${itemId}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.json();
}