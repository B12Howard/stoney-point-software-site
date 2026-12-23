# Tote answer bank

Source for the "ask a question" box on the Tote page. Each card is one answer, written to stand on its own,
plus the other ways a visitor might ask it. The search matches a visitor's question against the card's
title and its "Asked as" lines, then shows the answer word for word. Nothing here is generated at visit
time, so every claim on this page is one we wrote and checked.

Rules for every card:
- Only state what the app does today. Checked against the code on 2026-11-27 (branch `security-hardening`).
- Long-form voice: full sentences, no em-dashes, no clipped fragments, credit Remodel Showroom's team for
  the idea and Stoney Point for the build.
- `Link:` sends the visitor somewhere on the page (the demo, a section) when that explains it better.
- `Status:` is anything not true in production yet, or a fact still waiting on Howard. Remove it once settled.

Answers from Howard folded in on 2026-11-27. No card is waiting on him now.

---

## What Tote is

### what-is-tote: What is Tote?
Asked as: what does Tote do · how does this work · what is this · explain Tote · what am I looking at
Answer: Tote is the page your client gets in place of the PDF, the signature request and the invoice. It
shows the selections you've specified, grouped by room with photos and prices. Your client says yes or no
to each item, agrees to your terms and pays the deposit or the full amount, all from one link and usually
in one sitting. Your team gets the order with the money already attached.
Link: the demo (top of the page)

### who-is-it-for: Who is Tote for?
Asked as: is this for interior designers · does it work for contractors · remodelers · kitchen and bath · showrooms · is it right for my firm
Answer: Tote is built for interior designers, kitchen and bath designers and home remodelers, the firms
that put together product selections for a client and then wait for a yes and a deposit before they can
order. It started inside a remodeling firm in the Hamptons, Remodel Showroom, and works best for teams that
specify in Gather today.
Link: Who it's for

### why-not-docusign-invoice: Why use Tote instead of a PDF, DocuSign and an invoice?
Asked as: what's wrong with how I do it now · why switch · benefits · DocuSign · we already send invoices · mood boards · why is this better
Answer: Today the selections, the agreement and the payment usually live in three places, so a client can
read the PDF, mean to sign and forget to pay, and each step is a chance for the project to stall. In Tote
the client approving the items is the purchase: they make their choices, accept your terms and pay on the
same page, and your team doesn't have to match a signed document to a check that arrives a week later.
Link: What changes with Tote

### remodel-showroom: Who built Tote, and is anyone using it?
Asked as: who made this · is it new · who uses it · references · Remodel Showroom · Stoney Point Software · track record
Answer: Tote was released in 2025 as a custom build for Remodel Showroom, a remodeling firm in the Hamptons, and
the idea came from their owner and their sales and design team, who were tired of chasing signatures and
deposits. Stoney Point Software built it, rebuilt it so other firms can use it, and runs it today.
Remodel Showroom still uses Tote for its client orders. With selections approved and paid sooner, their
team places purchase orders sooner and gets remodels started sooner, and their sales lead says the
discounts and the option to pay half now and half later have brought in more payments.

---

## Building and sending a tote

### gather-extension: Does Tote work with Gather?
Asked as: Gather · GatherIt · Chrome extension · import from Gather · do I have to retype everything · FF&E software
Answer: Yes. The Tote extension for Chrome adds a Create Tote button to your Gather project. You tick the
items, click the button, and the photos, SKUs, quantities and prices come over exactly as they are in
Gather, so nobody retypes a spec sheet.
Link: Chrome Web Store, https://chromewebstore.google.com/detail/tote-extension/kaoenfijafokpfpkgbnjcnjnhfhjjlfa

### no-gather: What if we don't use Gather?
Asked as: spreadsheet · Excel · upload · Studio Designer · Programa · Houzz · other software · we don't use Gather
Answer: You can upload a spreadsheet instead. Tote reads the items, quantities and prices from it and
builds the tote the same way. If you specify in Studio Designer, Programa, Houzz Pro or another program
and want it connected directly, ask us, because we build connections like that when a firm asks for one.

### what-comes-over: What shows on a tote?
Asked as: photos · SKUs · what does my client see · item details · rooms · areas · what information
Answer: Each item shows its photo, name, price and quantity, grouped under the room it belongs to, with
your logo, colours and company name across the top. The client sees your firm, not ours.
Link: the demo

### lock-items: Can I stop a client from removing something?
Asked as: required items · must have · lock · can they remove the cabinets · mandatory · can't be declined
Answer: Yes. Lock the items the job depends on, such as a cabinet package, and they show on the tote
without Yes and No buttons, so the client can't take them out of the order.

### deposit: How do deposits work?
Asked as: deposit · retainer · credit a deposit · already paid a deposit · down payment
Answer: If you've already collected a deposit, Tote can credit it on the order so the client sees it come
off the total as its own line. You set a standard deposit for your firm and can change the amount on any
single tote before you send it.

### partial-payment: Can the client pay part now and the rest later?
Asked as: partial payment · pay half · installments · split payment · balance later · 50% now · pay in parts
Answer: Yes. Choose a percentage to charge now, such as 50 percent, when you create the tote. The client
pays that amount at checkout, and the rest shows as a balance that your team collects before delivery,
the way you collect payments today. Part-paid totes stay on your dashboard, and your team is reminded
about the balance every 14 days by default until someone marks it paid. Tote doesn't take that second
payment itself yet; if you'd like your clients to pay the balance through Tote, tell us and we'll build it.

### discounts: Can I offer discounts?
Asked as: discount · promo · incentive · pay up front discount · multi room · deal · encourage clients to commit · coupon
Answer: Yes. Tote comes with three you can switch on per tote: 5 percent for paying up front, 2 percent
for doing more than one room, and 2 percent for deciding quickly. You can change the amounts, add your
own, or add a one-off discount as a percentage or a dollar amount. Each one shows as its own line, so the
client can see what they're saving.
Link: Give them a reason to say yes today

### tax-shipping: How are sales tax and delivery fees handled?
Asked as: sales tax · tax rate · shipping · delivery fee · handling · warehousing · freight
Answer: You set your sales tax rate and a shipping, handling and warehousing fee as a percentage, and Tote
adds both to the order summary as separate lines before the client pays.

### edit-after-send: Can I change a tote after I've sent it?
Asked as: edit · change a price · fix a mistake · add an item · revise · update after sending · revisions
Answer: A tote is fixed once it's sent, so the client always sees exactly what they agreed to. If
something changes, update the spec, send a new tote and void the old one, which stops its link working.

### void: What if I send the wrong one?
Asked as: void · cancel a tote · sent by mistake · wrong client · delete a tote · take it back
Answer: Void it from the dashboard and the link stops working straight away. A tote that's already been
part-paid can't be voided until the balance is settled, so nothing paid gets lost.

---

## Your client's side

### client-account: Does my client need an account or an app?
Asked as: login · sign up · download · password · app · does the client need to register
Answer: No. They open the link on any phone, tablet or computer and go straight to the selections. There's
nothing to download and no password to remember.

### mobile: Does it work on a phone?
Asked as: mobile · iPhone · Android · tablet · iPad · small screen
Answer: Yes. Most clients open the link on their phone, so the tote is built for a phone first, and it
works the same on a tablet or a computer.
Link: the demo

### say-no: What happens when the client says no to an item?
Asked as: decline · reject · client doesn't want something · removed items · follow up · what they didn't buy
Answer: The item simply drops out of the order and the total updates. When the client pays, your team's
alert lists what sold and what they said no to, so you know exactly what to follow up on.

### decline-all: What if the client doesn't want anything?
Asked as: client said no to everything · rejected all · walked away · abandoned · nothing selected
Answer: If the client says no to every item, the page tells them their designer will follow up, and your
team gets an alert straight away so the conversation can happen while it's fresh.

### link-expiry: How long does a link last?
Asked as: expire · expiry · how long is it valid · link stopped working · old link · deadline
Answer: Seven days. That keeps prices and availability current. If the client needs longer, send a new
tote and they'll have another seven days.

### private-link: Can someone else open my client's link?
Asked as: secure · private · forwarded link · phone verification · who can see it · protect the link
Answer: Each link is long and unguessable, and it expires after seven days. For extra protection, add the
client's phone number to the project and turn on the phone check, and they'll confirm the number before
they can see the tote.

### terms: Can I include my own terms?
Asked as: terms of service · contract · terms and conditions · agreement · return policy · cancellation policy
Answer: Yes. Your terms appear at checkout, and the client has to open them and click I Agree before they
can pay. The terms they agreed to print on their receipt.
Link: the demo (try checkout)

### e-signature: Is there an e-signature?
Asked as: sign · signature · DocuSign · signed contract · initials
Answer: There's no separate document to sign. The client must agree to your terms before they can pay,
and the terms print on their receipt, so the agreement and the payment are one step instead of two things
to chase.

### branding: Will my clients see Tote's name?
Asked as: white label · my logo · my branding · my colours · does it say Tote
Answer: Your clients see your firm: your logo, colours and company name on the tote, and receipts sent in
your firm's name, with replies coming straight to you. We set this up with you so it looks like part of your business.

### client-address: What web address will my clients see?
Asked as: custom domain · own domain · subdomain · URL · website address · will they trust the link · does the link look like spam · branded link
Answer: An address on your own domain, such as tote.your-firm.com, which is also where your team signs
in. Your clients stay on it from the link you send through to payment, so they know the page asking for
their card is yours. You add one record to your domain's settings, and we walk you through it during
setup.
Status: Needs the firm's own copy with `FIRM_HOST` set and a CNAME from the firm (`single-client-copy.md` in the
app repo). Built and tested locally; not yet run on a real domain. A firm that can't add the record uses
`{firm}.totesyes.com` instead.

### receipt: Does the client get a receipt?
Asked as: receipt · invoice · confirmation · proof of payment · PDF receipt · email confirmation
Answer: Yes. As soon as they pay, the client gets a PDF receipt by email in your firm's name, listing what
they bought, what they paid, any balance still due and the terms they agreed to. Your team can download
the same receipt from the tote's page or send it again.

---

## Money

### gateways: Which payment processors does Tote work with?
Asked as: payment processor · merchant account · Stripe · Square · Authorize.net · Chipd · NMI · QuickBooks Payments · gateway
Answer: Tote works with Authorize.net and Chipd, using your own account. If you use Stripe, Square or
another gateway, ask us, because we add gateways when a firm asks for one.

### fees: Does Tote take a cut of each payment?
Asked as: fees · transaction fee · percentage · processing fee · markup · hidden fees · per sale
Answer: No. Payments run through your own gateway at the rate you already pay, and the money goes into
your merchant account. Tote is a flat monthly price and doesn't add anything on top of your gateway's fee.

### payout: When do I actually get the money?
Asked as: payout · deposit to my bank · how fast · settlement · when does the money arrive · get paid in minutes
Answer: The payment is approved the moment your client pays, so you know it's paid within minutes of them
opening the link. The money then reaches your bank on your gateway's usual schedule, which Tote doesn't
change.

### wallets: Can clients pay with Apple Pay or Google Pay?
Asked as: Apple Pay · Google Pay · wallet · pay with phone · cards accepted · credit card · ACH · bank transfer
Answer: Clients pay by card. If you use Chipd, Apple Pay can be switched on as well, and Remodel Showroom's
clients already pay with it. If you'd like clients to pay by bank transfer (ACH) and your gateway supports
it, ask us and we'll add it.

### held-payments: What if a payment is held or fails?
Asked as: declined · fraud review · held · payment didn't go through · failed · stuck
Answer: If the gateway holds a payment for review or it doesn't finish, the firm's owner gets an email and
the tote is flagged on the dashboard with the reason. Payments held by Authorize.net are checked every 15
minutes and clear on their own once the gateway approves them.

### refunds: How do refunds work?
Asked as: refund · money back · return · cancel an order · chargeback
Answer: Refunds are issued in your payment gateway, the same way you'd refund any other card payment.
Tote doesn't issue refunds itself.

---

## Your team

### alerts: How does my team find out about a payment?
Asked as: notifications · alerts · Slack · text message · email · how do I know · notify my team
Answer: The moment a client pays, your team gets a Slack message or an email that lists what sold and
what the client said no to. You choose who hears about what, so the salesperson can get their own
clients' payments and the owner can get everything. Text message alerts are planned for later.

### reminders: What if a client doesn't pay?
Asked as: reminder · unpaid · ignored · follow up · nudge · chase · stale · no response
Answer: If a tote sits unpaid for five days, the salesperson gets a reminder so they can follow up while
the client still remembers the selections. You can change the number of days for your firm.

### dashboard: How do I see where every tote stands?
Asked as: dashboard · status · overview · pipeline · which are paid · tracking · report
Answer: Every tote shows on one dashboard with its status (waiting, paid, part-paid, on hold or void), its
salesperson and its amount, so you can see what's outstanding at a glance.
Link: How a tote works, step 4

### team-logins: Can my whole team use it?
Asked as: users · seats · staff · logins · permissions · roles · salespeople · how many users
Answer: Yes, and you don't pay per person. Studio includes up to 3 logins and Firm up to 15. Each staff
member gets their own login and manages their own totes, and owners see everything across the firm,
manage the team and change the settings.
### export: Can I get the numbers out for my bookkeeper?
Asked as: export · report · accounting · bookkeeper · CSV · Excel · QuickBooks · reconcile
Answer: Yes. Export paid and unpaid totes for any date range as a spreadsheet your bookkeeper can work
from. The payments themselves are in your gateway's own reports as well.

---

## Your other tools

### crm: Does Tote work with my CRM?
Asked as: CRM · Pipedrive · HubSpot · Salesforce · deal · sync
Answer: If you use Pipedrive, connect it once and every paid tote adds a note and the receipt to the
client's deal, so your sales history stays in one place. For other CRMs, Tote can send each payment to
your own system through a webhook, and if you'd like a direct connection to the CRM you use, ask us.
Status: NOT LIVE YET. The Pipedrive connector and webhooks are built but not deployed.

### zapier: Can Tote connect to Zapier, Make or our own systems?
Asked as: Zapier · Make · integrations · API · webhook · automate · connect to other apps · n8n
Answer: Yes. Tote can send a message to a web address you choose whenever a tote is created, paid,
declined or left unpaid, so Zapier, Make or your own system can pick it up and do the rest.
Status: NOT LIVE YET. Webhooks are built but not deployed.

### quickbooks: Does Tote sync with QuickBooks?
Asked as: QuickBooks · Xero · accounting software · sync invoices · bookkeeping software
Answer: Not directly today. You can export your totes for any date range for your bookkeeper, and a
webhook can pass each payment to a tool like Zapier that does connect to QuickBooks. If you'd like Tote
to sync with your accounting software itself, ask us and we can build it.
Status: The webhook part is NOT LIVE YET (built, not deployed).

### custom: Can you add something Tote doesn't do?
Asked as: custom features · customize · can you add · feature request · change how it works · integrate with our system · build something for us · custom work
Answer: Often, yes. When a request would help other firms, such as a connection to accounting or CRM
software, we build it into Tote for everyone, with no extra charge. If it only fits your business, such as
an export in your own format or a link to software you built in-house, we'll give you a fixed price up
front, with half to start and half on delivery. The monthly price stays the same either way.
Link: Pricing

---

## Privacy and security

### data-ownership: Who owns the data?
Asked as: my data · ownership · can I leave · lock-in · export my data · what happens if I cancel · delete my data
Answer: You do. Your firm's records sit in a database of their own, payments settle in your merchant
account, and receipts go out in your name, with replies coming to you. If you cancel, we give you a full export of your data and
then delete your copy of Tote.
Status: FEATURE NEEDED. Today an owner can only export the tote report; a full export and the deletion
are done by hand until the export-and-delete feature is built. Backups keep deleted data for up to 7 days.

### separate-copy: Is our data mixed with other firms'?
Asked as: shared · separate · private · other companies · where is it hosted · hosting · server · backups · who can see our data
Answer: No. Every firm gets its own copy of Tote, running on its own server with its own database and
file storage, so your projects, receipts and logins are kept apart from every other firm's. We take care
of the hosting, updates and backups.
Status: True only for firms on their own copy (`single-client-copy.md` in the app repo). Each has its own
server, database and bucket, but the databases share one managed Postgres cluster, so never claim separate
database hardware. Receipt backups need the nightly job in that guide.

### card-security: Is my clients' card information safe?
Asked as: PCI · card details · secure · encryption · hacking · safe to pay · credit card security
Answer: Card details go straight from your client's browser to your payment gateway and never reach Tote,
so we don't store card numbers at all. The billing address is sent with the payment and not kept either.

### client-privacy: What do you keep about my clients?
Asked as: privacy · personal data · GDPR · CCPA · client information · what do you store
Answer: Only what the order needs: the project name, the receipt with the client's name, and a phone
number if you use the phone check. If a client asks for their details to be removed, an owner can erase
them in one step, and the receipts are kept with the client's name taken off so your sales records still
add up.

### account-security: How is our account protected?
Asked as: two-factor · 2FA · password · login security · authenticator · account hacked
Answer: Every person on your team has their own login, and each can turn on two-factor sign-in with an
authenticator app. Repeated wrong passwords are slowed down, and every change in your account is recorded
in an activity log the owner can read.

---

## Pricing and getting started

### price: What does Tote cost?
Asked as: price · pricing · cost · how much · monthly · subscription · fee · plans · Studio · Firm
Answer: There are two plans. Studio is $149 a month for solo designers and small studios, with up to 3
logins. Firm is $299 a month for larger teams, with up to 15 logins. Both include every feature, including
Slack alerts, Pipedrive and webhooks. Pay for a year up front and you get two months free. Neither plan charges per
transaction or adds anything to your payments. Either way your firm gets its own private copy of Tote, with
hosting, updates and backups included.
Link: Pricing
Status: Pipedrive and webhooks are NOT LIVE YET (built, not deployed).
### free-month: Can we try it first?
Asked as: free trial · try it · test it out · free month · pilot · demo account · see if it works for us · price increase
Answer: Yes. Your first month is free. It starts when you send your first tote, or 30 days after setup,
whichever comes first, so it's spent on real clients. If Tote isn't for you, you leave with nothing owed.
Link: Pricing
### contract: Is there a contract?
Asked as: contract · commitment · cancel · annual · month to month · minimum term · setup fee · cancel anytime
Answer: No. There's no contract and no setup fee. You pay month to month, or yearly for two months free,
and we set your firm up ourselves as part of the plan. Tote is invitation only while it's early.
### setup: What's involved in setting up?
Asked as: onboarding · getting started · how long to set up · implementation · what do you need from me
Answer: We set it up with you: your payment gateway, your email, your Slack or email alerts, your logo,
colours and terms, and your team's logins. It usually takes a day or two, depending on how many people
need logins, which gateway you use and which alerts you want. Your clients see your name on every tote,
not ours.

### why-no-signup: Why can't I just sign up?
Asked as: sign up · self serve · create an account · try it now · request access · waitlist
Answer: Every firm gets its own copy of Tote, and we set each one up ourselves, so we take on a few
firms at a time. That way setup gets done right and we stay close to how you actually work.

### support: What if something goes wrong?
Asked as: support · help · contact · problem · bug · who do I call · customer service
Answer: You reach us directly at Stoney Point Software. Email howard@stoneypointsoftware.com and we'll
answer within one business day. If something is urgent, like clients being unable to pay, call
(213) 534-6018. Fixing anything that's broken is always included. Your clients contact you, not us, and
every tote shows them your name.

---

## Results

No hard numbers yet; these say what Remodel Showroom has seen and nothing more.

### faster-payment: How much faster will I get paid?
Asked as: speed · faster · how long until clients pay · time to deposit · results · cash flow
Answer: It depends on how quickly your client responds, so we can't promise a number for your firm.
In 2026, half of the totes paid through Tote were paid within about two and a half hours of being
sent, and nine in ten within four days, because everything the client needs to say yes
and pay is on one page. Some clients still take longer, which is why Tote reminds your salesperson when
a tote sits unpaid.

### clients-adopt: Will my clients actually use it?
Asked as: older clients · elderly customers · not tech savvy · not good with computers · adoption · will they like it · clients confused · hesitant · what if my client can't figure it out
Answer: Tote was built with the client in mind: there's no account to create and nothing to download.
They open the link, go through the items and pay. Not every client will use it, and not every Remodel
Showroom project is paid through Tote, so you can keep taking payment the old way when a client prefers.

### time-saved: How much time will my team save?
Asked as: time saved · admin · paperwork · efficiency · productivity · hours · busywork
Answer: Tote replaces the mood board you send for approval, the document signing software, the receipts
you send by hand and the checks you collect in person or by mail. In their place, your team creates a
tote from your FF&E software and emails one link. The time you save is however long those steps take
your team today.

### bigger-orders: Will clients buy more?
Asked as: order size · upsell · whole house · more rooms · average order · bigger projects
Answer: We don't have numbers on order size yet. What Remodel Showroom's sales lead has seen is that the
discounts, such as the one for doing more than one room, and the option to pay half now and half later
bring in more payments.

---
