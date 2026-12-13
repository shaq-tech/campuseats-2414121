# AI usage log

Using AI never costs marks; a vague or missing log does.
Add a new section every week, before you tag. Did not use AI? Write "None" under Tool(s).

## Week 1

- Tool(s): None
- What I asked for:
- What I kept, changed or rejected, and why:
- One thing the AI got wrong and how I fixed it:

## Week 2

- Tool(s): ChatGPT
- What I asked for: help in understanding why my website was balnk
- What I kept, changed or rejected, and why: 2 mistakes: 1 spelling of MenuList, 2 header cartCount was in the wrong place in App.jsx
- One thing the AI got wrong and how I fixed it: it assumed I didn't fix the issues, so i let it know I already fixed it.

## Week 3

- Tool(s): Claude
- What I asked for: help with the Week 3 lab: fetching vendors, cart handlers, cart page, checkout form, merging a classmate's vendors.json, and the category buttons/filter.
- What I kept, changed or rejected, and why: rejected its first App.jsx because it hid the header while loading (not in the labsheet). Kept the cart and form code after reading it. Removed the wrapper from my friend's json so it's a plain array. Left out "My Orders" since the Week 3 header doesn't have it.
- One thing the AI got wrong and how I fixed it: it said the borderradius typo in my css breaks the input corners. It doesn't, the browser just ignores it.

## Week 4

- Tool(s): Claude
- What I asked for: walked through the Week 4 lab step by step: useLocalStorage and useVendors hooks, cart context and useCart, the pages and routes, and my feature (category filter in the URL with ?cat=).
- What I kept, changed or rejected, and why: kept the code from the walkthrough and read through it. Kept my own CategoryFilter component and moved the filter logic into VendorPage.
- One thing the AI got wrong and how I fixed it: its commit steps split VendorPage.jsx into its own commit, which would leave the first commit importing a file that isn't in it. Fix: put everything in one commit, or check that each commit runs.

## Week 5

- Tool(s): Claude
- What I asked for: help going through the Week 5 lab step by step: connecting Firebase, the auth context, login and register pages, protected routes, and my feature (remember the category per user).
- What I kept, changed or rejected, and why: kept the labsheet code and read it. For my feature I kept the key ce-category-<uid> as the labsheet says. Skipped the Part A code-along because of time.
- One thing the AI got wrong and how I fixed it: it jumped ahead to the next step while I was still on the one before, and it got confusing. I told it where I really was and it went back.

## Week 6

- Tool(s): Claude
- What I asked for: help going through the Week 6 lab step by step: Firestore setup and seeding, live menus and orders, placing, changing and cancelling orders, and my feature (category filter in the query).
- What I kept, changed or rejected, and why: kept the labsheet code and read it. In VendorPage I kept my own category filter and saved category from the earlier weeks instead of the plain labsheet version. In useVendors I moved the loading and error reset out of the effect into reload() so lint passes. Skipped the Part A code-along.
- One thing the AI got wrong and how I fixed it: for the seedDemoData error its first guesses were a missing export or an old cached file. The real cause was in the F12 console: firebase.js did not export db. I added the export const db line.

## Week 7

- Tool(s): Claude
- What I asked for: help going through the Week 7 lab step by step: roles and profiles, apply as vendor and admin approval, the vendor dashboard, security rules, and my feature (vendors set the category).
- What I kept, changed or rejected, and why: kept the labsheet code and read it. I changed useSubscription so it does not call setLoading(true) inside the effect, because that gave a lint error. I split the vendors read rule into get and list so a shop that does not exist still shows Vendor not found. I kept my own category filter from the earlier weeks. Skipped Part A.
- One thing the AI got wrong and how I fixed it: [write one real thing that went wrong this week and how you fixed it. Do not invent one. If nothing did, write what you had to check or fix yourself.]
