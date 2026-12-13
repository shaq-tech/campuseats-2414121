# Week 1 reflection

Answer each question in 1–3 sentences, in your own words.

1. What is the difference between building a UI imperatively (plain DOM code) and declaratively (React)?

Imperative UI would instruct the computer with step by step on what to do while declarative allows you to describe what your screen looks like.

2. Why must a component name start with a capital letter?

because lowercase letter are treated as HTML by react

3. What does a fragment <>...</> do, and why not just use a <div>?

it allows for multiple grouped elements to be written in 1 section of a fragment while div requires alot.

4. Name one benefit of splitting the UI into small components.

More control over the modular aspects of the screen.

## Week 6

**1. What happens from Place order until the order shows on the Orders page**

When I click Place order, handleSubmit in CheckoutForm runs validate and, if there are no errors, calls onPlaceOrder, which is handlePlaceOrder in CartPage.jsx. That calls placeOrders(user, cart, details) in services/orders.js. placeOrders groups the cart lines by vendorId with a Map, makes a writeBatch and uses batch.set to add one order document per shop, with status "Received" and createdAt as serverTimestamp(). batch.commit() saves them all together or not at all. Back in handlePlaceOrder, clearCart() empties the cart and navigate("/orders") opens the Orders page. That page uses useMyOrders, which already has a listener from subscribeToMyOrders (onSnapshot with where("studentUid", "==", uid)). When Firestore gets the new documents it runs my callback, the hook calls setOrders, and the page re-renders. I never call setOrders myself because the listener does it for every change, so the screen always shows what is really in Firestore.

**2. Why orders is a top-level collection, and why copy vendorName and item names and prices**

One checkout can make orders for different shops, and a student needs to see all their own orders with one query, where("studentUid", "==", uid). If orders were inside each vendor I would need a separate query for every shop. Each order copies vendorName and each item's name and price because an order is a record of what happened at that moment. If a shop later changes a price or renames or deletes an item, my old order must still show what I really bought and paid. Firestore also has no joins, so copying the data means the Orders page needs only one read.

**3. My personal feature (category filter)**

The data is the category field of each menu document at vendors/{vendorId}/menu/{itemId}. The line that reads it is in subscribeToMenu in services/vendors.js:

`query(menuRef, where("category", "==", category))`

When a category button is clicked the URL changes (?cat=Drinks), useVendor gets the new category, and its effect stops the old listener and starts a new query. For All there is no where(), so the whole menu loads. The remembered category per user from Week 5 is still saved in localStorage under ce-category-<uid>.

**Bug I hit this week**

What happened: the /seed page was blank and the console said that /src/firebase.js does not provide an export named db. Cause: vendors.js imports db from firebase.js, but my firebase.js did not have the line export const db = getFirestore(app); I thought I had done the B1 change but that line was not in the file. The F12 console named the exact file and export, so I could find it. Fix: I added the getFirestore import and the export const db line, saved, and hard refreshed.

## Week 7

**1. One rule explained line by line (create an order)**

allow create: if signedIn()
&& request.resource.data.studentUid == request.auth.uid
&& request.resource.data.status == 'Received'
&& request.resource.data.vendorOwnerUid == vendorOwner(request.resource.data.vendorId);

This rule decides who can make a new order. signedIn() means request.auth is not null, so a guest cannot create an order. The studentUid in the new order must be the same as the uid of the person logged in, so I cannot make an order in someone else's name. The status must be Received, so nobody can create an order that is already Ready or Collected. The vendorOwnerUid must be the real owner of that shop, which the rule looks up from the vendors collection with vendorOwner(). This stops someone sending an order to a fake owner. All the lines are joined with &&, so if one of them is false the whole create is denied.

**2. Who can read and write**

Users: a person can read their own profile and the admin can read all. A new profile can only be created for yourself with the role student. You can update your own profile but not change your role. The admin can update or delete any.

Vendors: anyone can read approved shops. The owner and the admin can also read their own unapproved shop. A signed in user can create a shop only for themselves with approved set to false. The owner can update the shop but cannot change approved or ownerUid. Only the admin can approve or delete.

Menu: anyone can read the menu. Only the shop owner or the admin can write, which means add, change or delete items.

Orders: the student who made the order, the shop owner and the admin can read it. A student can create an order for themselves. The shop owner can change only the status. The student can change only the pickup time, or delete the order, and only while it is still Received.

**3. Why hiding the buttons in React is not enough**

Hiding a button only changes what I see in my own browser. The Firebase keys and the project are inside the page, so anyone can press F12 and call updateDoc on a menu item without using my buttons at all. React never gets a say in that. What really stops it is the security rules, because Google checks them on its own server for every read and write. When a student tries to change a menu price the rule sees that they are not the owner or admin, and the answer is permission-denied.
