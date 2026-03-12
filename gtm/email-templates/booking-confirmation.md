# Booking Confirmation Email

**Trigger:** Booking status changes to "confirmed" (payment processed after host approval)
**Sends To:** Both host and renter (separate versions below)
**Sender:** PopVenue <bookings@popvenue.com>
**Reply-To:** support@popvenue.com

---

## VERSION A: Renter Confirmation

**Subject:** Booking Confirmed - {listing_title} on {event_date}

**Preview Text:** Your venue is booked! Here are your event details and venue address.

---

**Body:**

Hi {renter_name},

Great news -- your booking is confirmed! Here are the details for your upcoming event.

---

### Booking Details

| | |
|---|---|
| **Venue** | {listing_title} |
| **Address** | {full_address} |
| **Date** | {event_date_formatted} |
| **Time** | {start_time} - {end_time} ({total_hours} hours) |
| **Guests** | {guest_count} |
| **Event Type** | {event_type} |

---

### Payment Summary

| | |
|---|---|
| Venue rate | {hourly_rate}/hr x {total_hours} hrs = {subtotal} |
| Cleaning fee | {cleaning_fee} |
| Security deposit | {security_deposit} |
| Service fee (12%) | {service_fee} |
| **Total charged** | **{total_price}** |

Your payment has been processed. The security deposit of {security_deposit} will be refunded within 7 days after your event, provided no damages are reported.

**Payment ID:** {stripe_payment_intent_id}

---

### Your Host

**{host_name}**
{host_phone}

You can message your host directly through PopVenue to coordinate setup, access, parking, and any other details.

[Message Your Host] -> {app_url}/messages/{booking_id}

---

### Before Your Event

- **Arrive on time.** Your booking window is {start_time} to {end_time}. This includes setup and teardown.
- **Review the house rules.** Your host has specific guidelines for their space. [View House Rules]({app_url}/bookings/{booking_id})
- **Coordinate with your host.** Reach out at least 48 hours before to confirm logistics like parking, load-in access, and key handoff.
- **Bring your event insurance** if required by the venue (noted in house rules).

---

### Cancellation Policy

- **7+ days before event:** Full refund minus 5% processing fee
- **3-6 days before event:** 50% refund
- **Less than 3 days:** No refund
- Security deposit refund is separate and processed after the event

Need to cancel? [Manage Your Booking]({app_url}/bookings/{booking_id})

---

### Need Help?

- **Email:** support@popvenue.com
- **Call/Text:** (239) 555-0100
- **Booking Reference:** {booking_id}

Have an amazing event!
The PopVenue Team

---

## VERSION B: Host Confirmation

**Subject:** Booking Confirmed - {listing_title} on {event_date}

**Preview Text:** Payment received. Here are the event details and your expected payout.

---

**Body:**

Hi {host_name},

A booking for your space has been confirmed and payment has been processed. Here are the details.

---

### Booking Details

| | |
|---|---|
| **Venue** | {listing_title} |
| **Date** | {event_date_formatted} |
| **Time** | {start_time} - {end_time} ({total_hours} hours) |
| **Guests** | {guest_count} |
| **Event Type** | {event_type} |
| **Event Description** | {event_description} |

---

### Your Renter

**{renter_name}**
{renter_email}
{renter_phone}

[Message Your Renter] -> {app_url}/messages/{booking_id}

---

### Payout Summary

| | |
|---|---|
| Venue rate | {hourly_rate}/hr x {total_hours} hrs = {subtotal} |
| Cleaning fee | {cleaning_fee} |
| **Your payout** | **{host_payout}** |

Your payout of **{host_payout}** will be transferred to your connected bank account within 2-3 business days after the event is completed.

The security deposit of {security_deposit} is held by PopVenue. If you need to file a damage claim, you have 48 hours after the event ends.

---

### Before the Event

- **Confirm logistics** with your renter at least 48 hours ahead (parking, access, key handoff)
- **Prepare the space** according to your listing description
- **Be available** by phone during the event in case questions arise
- **Complete the event** by marking the booking as "completed" in your dashboard after it concludes

[View Booking Details] -> {app_url}/dashboard/bookings/{booking_id}

---

### Need Help?

- **Email:** support@popvenue.com
- **Call/Text:** (239) 555-0100
- **Booking Reference:** {booking_id}

Thank you for hosting on PopVenue!
The PopVenue Team

---

*You are receiving this email because you have an active booking on PopVenue. [Manage email preferences]({app_url}/settings/notifications) | [Unsubscribe]({unsubscribe_url})*
