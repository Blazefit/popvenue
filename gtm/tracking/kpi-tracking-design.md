# PopVenue Naples — KPI Tracking Design

## Primary KPIs (Weekly Dashboard)

### Supply Metrics
| Metric | Definition | Week 4 Target | Week 8 Target | Week 12 Target |
|--------|-----------|---------------|---------------|----------------|
| Total Listings | Active listings on platform | 3 | 8 | 15 |
| New Listings/Week | Listings published this week | 1 | 1-2 | 2 |
| Host Pipeline | Properties in onboarding | 3 | 5 | 8 |
| Host Conversion Rate | % of outreach that becomes a listing | 10% | 15% | 20% |
| Avg Photos/Listing | Indicator of listing quality | 3 | 5 | 6+ |

### Demand Metrics
| Metric | Definition | Week 4 Target | Week 8 Target | Week 12 Target |
|--------|-----------|---------------|---------------|----------------|
| Site Visitors/Week | Unique visitors (Google Analytics) | 50 | 150 | 400 |
| Registered Renters | Total renter signups | 10 | 40 | 100 |
| Search-to-View Rate | % of searches that click a listing | 20% | 30% | 35% |
| Listing View-to-Request | % of detail views that request booking | 3% | 5% | 8% |

### Transaction Metrics
| Metric | Definition | Week 4 Target | Week 8 Target | Week 12 Target |
|--------|-----------|---------------|---------------|----------------|
| Booking Requests/Week | New booking requests submitted | 0 | 2 | 5 |
| Approval Rate | % of requests approved by hosts | - | 80% | 85% |
| Completed Bookings | Total bookings fully completed | 0 | 3 | 10 |
| GMV (Gross Merch Value) | Total booking value (before fees) | $0 | $3,000 | $10,000 |
| Avg Booking Value | GMV / completed bookings | - | $750 | $800 |
| Revenue (Service Fees) | 12% renter fee + 3% host fee | $0 | $450 | $1,500 |

### Engagement Metrics
| Metric | Definition | Week 4 Target | Week 8 Target | Week 12 Target |
|--------|-----------|---------------|---------------|----------------|
| Avg Reviews/Listing | Post-booking reviews | 0 | 1 | 2 |
| Avg Rating | Mean star rating | - | 4.5+ | 4.5+ |
| Messages/Booking | Thread depth | - | 4 | 5 |
| Repeat Booking Rate | % of renters who book again | - | - | 15% |

## Marketing KPIs

### Channels
| Channel | Metric | Week 4 | Week 8 | Week 12 |
|---------|--------|--------|--------|---------|
| Google Ads | Click-through rate | 3% | 4% | 5% |
| Google Ads | Cost per click | $2.50 | $2.00 | $1.80 |
| Google Ads | Cost per signup | $25 | $20 | $15 |
| Instagram | Followers | 50 | 200 | 500 |
| Instagram | Engagement rate | 3% | 4% | 5% |
| Email List | Subscribers | 25 | 100 | 300 |
| Email | Open rate | 35% | 30% | 28% |
| Email | Click rate | 5% | 4% | 4% |
| Blog | Organic visitors/mo | 20 | 100 | 300 |
| Referral | Signups from referrals | 0 | 5 | 15 |

### Customer Acquisition Cost (CAC)
| Segment | Formula | Target |
|---------|---------|--------|
| Host CAC | Total host acquisition spend / new hosts | < $50 |
| Renter CAC | Total renter acquisition spend / new renters | < $15 |
| Blended CAC | Total marketing spend / all new users | < $20 |

## Tracking Implementation

### Google Analytics 4 (GA4) Events
```
Event Name              | Parameters
------------------------|---------------------------
sign_up                 | method (email/google), role
listing_created         | space_type, neighborhood
listing_viewed          | listing_id, source
search_performed        | filters_used, result_count
booking_requested       | listing_id, total_price
booking_approved        | listing_id, response_time
booking_completed       | listing_id, total_price
review_submitted        | listing_id, rating
message_sent            | thread_id
favorite_toggled        | listing_id, action (add/remove)
```

### Supabase Queries for Metrics
```sql
-- Weekly GMV
SELECT SUM(total_price) / 100.0 as gmv
FROM bookings
WHERE status IN ('approved', 'completed')
AND created_at >= NOW() - INTERVAL '7 days';

-- Host conversion funnel
SELECT
  COUNT(*) FILTER (WHERE status = 'active') as active_listings,
  COUNT(*) FILTER (WHERE status = 'draft') as draft_listings,
  COUNT(DISTINCT host_id) as unique_hosts
FROM listings;

-- Booking approval rate
SELECT
  COUNT(*) FILTER (WHERE status = 'approved') * 100.0 / NULLIF(COUNT(*), 0) as approval_rate
FROM bookings
WHERE created_at >= NOW() - INTERVAL '30 days';

-- Avg response time (hours)
SELECT AVG(EXTRACT(EPOCH FROM (approved_at - created_at)) / 3600) as avg_hours
FROM bookings
WHERE approved_at IS NOT NULL;
```

### Weekly Review Spreadsheet Structure

| Tab | Contents |
|-----|----------|
| **Dashboard** | Summary charts: GMV trend, listings growth, booking funnel |
| **Supply** | Listing counts, host pipeline, quality scores |
| **Demand** | Traffic, signups, search behavior |
| **Transactions** | Bookings, revenue, avg values |
| **Marketing** | Channel performance, CAC, spend |
| **Cohorts** | Host cohort retention, renter repeat rates |

### Alerts (Set Up in Supabase)
- New booking request → Slack/email to founder
- Host hasn't responded in 24h → reminder email
- New review < 3 stars → flag for follow-up
- New host signup → welcome sequence trigger
