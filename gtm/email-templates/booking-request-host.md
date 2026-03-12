# Booking Request Notification - Host Email

**Trigger:** New booking request created (status = pending)
**Sends To:** Host of the listing
**Sender:** PopVenue <bookings@popvenue.com>
**Reply-To:** support@popvenue.com

---

**Subject:** New Booking Request - {listing_title} on {event_date}

**Preview Text:** {renter_name} wants to book your space. Review and respond within 48 hours.

---

**Body:**

Hi {host_name},

You have a new booking request for **{listing_title}**. Please review the details below and respond within 48 hours.

---

### Event Details

| | |
|---|---|
| **Date** | {event_date_formatted} |
| **Time** | {start_time} - {end_time} ({total_hours} hours) |
| **Event Type** | {event_type} |
| **Expected Guests** | {guest_count} |
| **Description** | {event_description} |

---

### About the Renter

| | |
|---|---|
| **Name** | {renter_name} |
| **Member Since** | {renter_joined_date} |
| **Past Bookings** | {renter_booking_count} |
| **Rating** | {renter_rating} |

---

### Earnings Breakdown

| | |
|---|---|
| Venue rate | {hourly_rate}/hr x {total_hours} hrs = {subtotal} |
| Cleaning fee | + {cleaning_fee} |
| **Your payout** | **{host_payout}** |

Security deposit of {security_deposit} will be collected from the renter and held by PopVenue.

---

### Respond Now

You have **48 hours** to approve or decline this request. If you do not respond, the request will automatically expire.

[Approve Booking] -> {app_url}/dashboard/bookings/{booking_id}?action=approve

[Decline Booking] -> {app_url}/dashboard/bookings/{booking_id}?action=decline

[Message Renter First] -> {app_url}/messages/{booking_id}

---

### Tips for Responding

- **Have questions?** Message the renter before deciding. You can ask about their event, setup needs, or anything else.
- **Declining?** No penalty for declining, but please include a brief reason so the renter can adjust their plans.
- **Approving?** Once you approve, the renter's payment will be processed and the booking becomes confirmed. Make sure the dates work before approving.
- **Calendar conflict?** If you need to block dates, update your availability in your dashboard to prevent future conflicts.

---

### Need Help?

If you have questions about this booking request, reach out to us:

- **Email:** support@popvenue.com
- **Call/Text:** (239) 555-0100
- **Booking Reference:** {booking_id}

Thank you for hosting on PopVenue!
The PopVenue Team

---

*You are receiving this email because you are a host on PopVenue with an active listing. [Manage email preferences]({app_url}/settings/notifications) | [Unsubscribe]({unsubscribe_url})*
