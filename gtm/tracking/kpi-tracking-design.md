# PopVenue - KPI Tracking Spreadsheet Design

Design specification for a Google Sheets or Excel workbook to track all marketplace KPIs. This document defines the tabs, columns, formulas, and conditional formatting needed.

---

## Workbook Structure

| Tab | Purpose | Update Frequency |
|---|---|---|
| Weekly Dashboard | High-level snapshot of all key metrics | Every Friday |
| Listing Metrics | Supply-side tracking: hosts, listings, quality | Weekly |
| Booking Metrics | Transaction tracking: requests, approvals, completions | Weekly |
| Revenue | Financial tracking: GMV, fees, payouts, unit economics | Weekly |
| Marketing | Channel performance, CAC, engagement, content | Weekly |

---

## Tab 1: Weekly Dashboard

This is the executive summary tab. Pull data from the other tabs using formulas. Include sparkline charts for trend visualization.

### Layout

**Row 1:** Title -- "PopVenue Weekly Dashboard"
**Row 2:** Reporting period (auto-populated from current week)
**Row 3:** Blank separator

**Rows 4-8: Supply Health**

| Column A | Column B | Column C | Column D | Column E |
|---|---|---|---|---|
| Metric | This Week | Last Week | Change | Target |
| Total Active Listings | =Listings!CurrentWeekTotal | =Listings!PriorWeekTotal | =(B5-C5)/C5 | 50 |
| New Listings This Week | =Listings!NewThisWeek | =Listings!NewLastWeek | =(B6-C6)/C6 | 3 |
| Host Pipeline (in onboarding) | Manual entry | Manual entry | =(B7-C7)/C7 | 10 |
| Host Response Rate (48hr) | =Bookings!ResponseRate | =Bookings!PriorResponseRate | =(B8-C8) | 90% |

**Rows 10-15: Demand Health**

| Column A | Column B | Column C | Column D | Column E |
|---|---|---|---|---|
| Metric | This Week | Last Week | Change | Target |
| Website Visitors | GA4 manual entry | Prior week | =(B11-C11)/C11 | 1,000 |
| New User Signups | Manual or query | Prior week | =(B12-C12)/C12 | 20 |
| Listing Page Views | GA4 manual entry | Prior week | =(B13-C13)/C13 | 2,000 |
| Booking Requests | =Bookings!RequestsThisWeek | Prior week | =(B14-C14)/C14 | 8 |
| Search-to-View Rate | =PageViews/Searches | Prior week | =(B15-C15) | 35% |

**Rows 17-22: Transaction Health**

| Column A | Column B | Column C | Column D | Column E |
|---|---|---|---|---|
| Metric | This Week | Last Week | Change | Target |
| Booking Requests | =Bookings!RequestsThisWeek | Prior week | Change | 8 |
| Bookings Confirmed | =Bookings!ConfirmedThisWeek | Prior week | Change | 5 |
| Bookings Completed | =Bookings!CompletedThisWeek | Prior week | Change | 3 |
| Approval Rate | =Confirmed/Requests | Prior week | Change | 85% |
| GMV This Week | =Revenue!WeeklyGMV | Prior week | Change | $5,000 |
| Platform Revenue | =Revenue!WeeklyRevenue | Prior week | Change | $600 |

**Rows 24-28: Engagement Health**

| Column A | Column B | Column C | Column D | Column E |
|---|---|---|---|---|
| Metric | This Week | Last Week | Change | Target |
| Reviews Submitted | =Bookings!ReviewsThisWeek | Prior week | Change | 2 |
| Average Rating | =AVERAGE of all reviews | Prior week | Change | 4.5 |
| Messages Sent | Manual or query | Prior week | Change | -- |
| Repeat Booking Rate | =RepeatRenters/TotalRenters | Prior week | Change | 15% |
| Favorites Added | Manual or query | Prior week | Change | -- |

### Conditional Formatting Rules

- **Green:** Metric meets or exceeds target
- **Yellow:** Metric is within 20% of target
- **Red:** Metric is more than 20% below target
- **Change column:** Green arrow up for positive change, red arrow down for negative

### Charts (embedded in dashboard)

1. **GMV Trend** -- Line chart, weekly GMV over time (sparkline or full chart)
2. **Listings Growth** -- Area chart, cumulative active listings by week
3. **Booking Funnel** -- Horizontal bar chart: Requests > Approved > Confirmed > Completed
4. **Revenue Trend** -- Line chart, weekly platform revenue

---

## Tab 2: Listing Metrics

Track every listing and aggregate supply metrics weekly.

### Section A: Weekly Summary (Rows 1-20)

| Column A | Column B | Column C | Column D | Column E | Column F | ... |
|---|---|---|---|---|---|---|
| Week | Week 1 | Week 2 | Week 3 | Week 4 | Week 5 | ... |
| New Listings Published | 3 | 7 | 5 | 5 | 2 | |
| Total Active Listings | 3 | 10 | 15 | 20 | 22 | |
| Listings Paused/Archived | 0 | 0 | 0 | 0 | 1 | |
| Net New Listings | 3 | 7 | 5 | 5 | 1 | |
| Listings by Type - Luxury Home | 1 | 3 | 5 | 7 | 8 | |
| Listings by Type - Vacant Retail | 1 | 2 | 3 | 4 | 4 | |
| Listings by Type - Outdoor Estate | 0 | 1 | 1 | 2 | 2 | |
| Listings by Type - Commercial Flex | 1 | 1 | 3 | 4 | 5 | |
| Listings by Type - Restaurant Offhours | 0 | 0 | 1 | 1 | 1 | |
| Listings by Type - Gallery/Cultural | 0 | 0 | 2 | 2 | 2 | |
| Avg Photos per Listing | 8 | 9 | 10 | 11 | 11 | |
| Avg Hourly Rate (all) | $350 | $325 | $310 | $305 | $300 | |
| Listings with 0 Views | 0 | 2 | 3 | 4 | 3 | |
| Listings with 0 Bookings | 3 | 10 | 14 | 17 | 16 | |
| Host Conversion Rate | -- | 14% | 15% | 20% | 18% | |
| Total Unique Hosts | 1 | 4 | 8 | 12 | 14 | |

**Formulas:**
- Total Active Listings = Prior week total + New - Paused/Archived
- Net New = New - Paused/Archived
- Host Conversion Rate = Listings Published / Outreach Emails Sent (from Marketing tab)
- Avg Hourly Rate = AVERAGE of hourly_rate for all active listings

### Section B: Individual Listing Tracker (Row 25+)

| Listing ID | Title | Host | Type | Neighborhood | Hourly Rate | Status | Published Date | Views (Total) | Views (This Week) | Bookings (Total) | Revenue (Total) | Avg Rating | Review Count | Last Booked |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| UUID | Waterfront Estate | Host Name | luxury_home | Royal Harbor | $450 | active | 2026-03-15 | 245 | 32 | 5 | $9,000 | 4.8 | 4 | 2026-05-20 |
| ... | ... | ... | ... | ... | ... | ... | ... | ... | ... | ... | ... | ... | ... | ... |

**Formulas:**
- Revenue = SUM of total_price from bookings where listing_id matches and status = completed
- Avg Rating = AVERAGE of ratings from reviews where listing_id matches
- Views (This Week) = Current total views - Prior week total views

---

## Tab 3: Booking Metrics

Track every booking request and aggregate transaction metrics weekly.

### Section A: Weekly Summary (Rows 1-25)

| Column A | Column B | Column C | Column D | ... |
|---|---|---|---|---|
| Week | Week 1 | Week 2 | Week 3 | ... |
| Booking Requests Received | 0 | 2 | 5 | |
| Requests Approved | 0 | 2 | 4 | |
| Requests Declined | 0 | 0 | 1 | |
| Requests Expired (no response) | 0 | 0 | 0 | |
| Bookings Confirmed (paid) | 0 | 2 | 4 | |
| Bookings Completed | 0 | 0 | 2 | |
| Bookings Cancelled | 0 | 0 | 0 | |
| Bookings Disputed | 0 | 0 | 0 | |
| Approval Rate | -- | 100% | 80% | |
| Cancellation Rate | -- | 0% | 0% | |
| Avg Response Time (hours) | -- | 8 | 12 | |
| Avg Booking Value | -- | $2,100 | $1,850 | |
| Avg Hours per Booking | -- | 5.5 | 5.0 | |
| Avg Guest Count | -- | 35 | 42 | |
| Reviews Submitted | 0 | 0 | 1 | |
| Avg Review Rating | -- | -- | 5.0 | |
| Review Submission Rate | -- | -- | 50% | |
| Top Event Type | -- | Pop-up shop | Corporate | |
| Bookings by Type - luxury_home | 0 | 1 | 2 | |
| Bookings by Type - vacant_retail | 0 | 1 | 1 | |
| Bookings by Type - outdoor_estate | 0 | 0 | 0 | |
| Bookings by Type - commercial_flex | 0 | 0 | 1 | |
| Bookings by Type - gallery_cultural | 0 | 0 | 0 | |

**Formulas:**
- Approval Rate = Approved / (Approved + Declined + Expired)
- Cancellation Rate = Cancelled / Confirmed
- Avg Response Time = AVERAGE of (approved_at - created_at) in hours
- Avg Booking Value = SUM(total_price) / COUNT(confirmed bookings)
- Review Submission Rate = Reviews / Completed Bookings

### Section B: Individual Booking Log (Row 30+)

| Booking ID | Listing | Renter | Host | Event Date | Hours | Event Type | Guest Count | Total Price | Status | Created | Approved At | Response Time (hrs) | Reviewed | Rating |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| UUID | Waterfront Estate | Jane D. | John H. | 2026-04-15 | 6 | Corporate | 45 | $3,050 | completed | 2026-04-01 | 2026-04-01 | 4 | Yes | 5 |

---

## Tab 4: Revenue

Track all financial metrics, unit economics, and projections.

### Section A: Weekly Revenue Summary (Rows 1-20)

| Column A | Column B | Column C | Column D | ... |
|---|---|---|---|---|
| Week | Week 1 | Week 2 | Week 3 | ... |
| Gross Merchandise Value (GMV) | $0 | $4,200 | $7,400 | |
| Cumulative GMV | $0 | $4,200 | $11,600 | |
| Platform Service Fees (12%) | $0 | $504 | $888 | |
| Cumulative Platform Revenue | $0 | $504 | $1,392 | |
| Host Payouts | $0 | $3,696 | $6,512 | |
| Avg Booking Value | -- | $2,100 | $1,850 | |
| Avg Host Payout per Booking | -- | $1,848 | $1,628 | |
| Avg Service Fee per Booking | -- | $252 | $222 | |
| Cleaning Fees Collected | $0 | $350 | $475 | |
| Security Deposits Held | $0 | $1,000 | $1,750 | |
| Security Deposits Refunded | $0 | $0 | $1,000 | |
| Damage Claims Filed | 0 | 0 | 0 | |

### Section B: Unit Economics (Rows 25-40)

| Metric | Formula | Current | Target |
|---|---|---|---|
| Average Booking Value (ABV) | Total GMV / Completed Bookings | $1,950 | $2,000 |
| Average Take Rate | Platform Revenue / GMV | 12% | 12% |
| Host CAC | Total Host Acquisition Spend / New Hosts | $45 | <$50 |
| Renter CAC | Total Renter Acquisition Spend / New Renters | $12 | <$15 |
| Blended CAC | Total Marketing Spend / All New Users | $18 | <$20 |
| Host LTV (12-month projected) | Avg Bookings/Host/Month x 12 x Avg Service Fee | $1,440 | $2,000 |
| Renter LTV (12-month projected) | Avg Bookings/Renter/Year x Avg Service Fee | $480 | $600 |
| LTV:CAC Ratio (Host) | Host LTV / Host CAC | 32:1 | >10:1 |
| LTV:CAC Ratio (Renter) | Renter LTV / Renter CAC | 40:1 | >10:1 |
| Gross Margin | (Platform Revenue - Payment Processing) / Platform Revenue | 88% | 85%+ |
| Monthly Burn Rate | All operating costs per month | $3,500 | -- |
| Months to Break Even | Burn Rate / Monthly Platform Revenue | 6 | <12 |

### Section C: Monthly Revenue Projection (Rows 45-55)

| Month | Projected Bookings | Projected ABV | Projected GMV | Projected Revenue | Actual GMV | Actual Revenue | Variance |
|---|---|---|---|---|---|---|---|
| Month 1 | 5 | $1,800 | $9,000 | $1,080 | | | |
| Month 2 | 12 | $1,900 | $22,800 | $2,736 | | | |
| Month 3 | 20 | $2,000 | $40,000 | $4,800 | | | |
| Q1 Total | 37 | $1,938 | $71,800 | $8,616 | | | |

---

## Tab 5: Marketing

Track all marketing channels, spend, and performance.

### Section A: Channel Performance (Rows 1-25)

| Column A | Column B | Column C | Column D | ... |
|---|---|---|---|---|
| Week | Week 1 | Week 2 | Week 3 | ... |
| **Paid Ads** | | | | |
| Facebook/IG Spend | $75 | $75 | $75 | |
| Facebook/IG Impressions | 12,500 | 14,000 | 13,200 | |
| Facebook/IG Clicks | 180 | 210 | 195 | |
| Facebook/IG CTR | 1.44% | 1.50% | 1.48% | |
| Facebook/IG CPC | $0.42 | $0.36 | $0.38 | |
| Facebook/IG Signups | 5 | 7 | 6 | |
| Facebook/IG Cost per Signup | $15.00 | $10.71 | $12.50 | |
| Google Ads Spend | $50 | $50 | $50 | |
| Google Ads Clicks | 20 | 25 | 22 | |
| Google Ads CTR | 4.2% | 4.8% | 4.5% | |
| Google Ads CPC | $2.50 | $2.00 | $2.27 | |
| Google Ads Signups | 2 | 3 | 2 | |
| **Organic** | | | | |
| Organic Search Visits | 15 | 25 | 40 | |
| Blog Post Views | 50 | 80 | 120 | |
| Venue Guide Downloads | 12 | 18 | 15 | |
| **Social Media** | | | | |
| Instagram Followers | 50 | 85 | 120 | |
| Instagram Engagement Rate | 4.2% | 3.8% | 4.0% | |
| Facebook Page Likes | 30 | 55 | 75 | |
| LinkedIn Followers | 20 | 35 | 50 | |
| **Email** | | | | |
| Email List Size | 50 | 85 | 120 | |
| Emails Sent | 50 | 85 | 120 | |
| Open Rate | 42% | 38% | 35% | |
| Click Rate | 8% | 6% | 5% | |
| **Referrals** | | | | |
| Referral Signups | 0 | 0 | 2 | |
| Referral Bookings | 0 | 0 | 0 | |

### Section B: Content Tracker (Rows 30-50)

| Date Published | Content Type | Title | Target Audience | URL | Views (Total) | Leads Generated | Notes |
|---|---|---|---|---|---|---|---|
| 2026-04-15 | Blog Post | Pop-Up Shop Guide | Renters | /blog/pop-up-shop-naples | 320 | 8 | Top performing post |
| 2026-04-22 | Blog Post | Earn From Your Property | Hosts | /blog/earn-from-property | 180 | 12 | Good host conversion |
| 2026-04-01 | Lead Magnet | Naples Venue Guide | Both | /venue-guide | 450 | 45 | 10% conversion rate |
| 2026-04-10 | SEO Page | Pop-Up Venue Naples | Renters | /pop-up-venue-naples | 200 | 5 | Ranking #8 for target KW |

### Section C: Outreach Tracker (Rows 55-70)

| Week | Host Emails Sent | Host Calls Made | Meetings Booked | Properties Confirmed | Demand Emails Sent | Partnerships Pitched | Press Pitches |
|---|---|---|---|---|---|---|---|
| Week 1 | 25 | 15 | 5 | 5 | 0 | 0 | 0 |
| Week 2 | 25 | 20 | 5 | 10 | 0 | 1 | 0 |
| Week 3 | 10 | 5 | 2 | 3 | 0 | 0 | 0 |
| Week 4 | 5 | 3 | 1 | 2 | 0 | 0 | 3 |
| Week 5 | 0 | 0 | 0 | 0 | 50 | 0 | 0 |
| Week 6 | 0 | 0 | 0 | 0 | 25 | 1 | 0 |

### Section D: Spend Summary (Rows 75-85)

| Category | Week 1 | Week 2 | Week 3 | ... | Monthly Total | Cumulative |
|---|---|---|---|---|---|---|
| Facebook/IG Ads | $75 | $75 | $75 | | $300 | $300 |
| Google Ads | $50 | $50 | $50 | | $200 | $200 |
| Retargeting | $0 | $0 | $0 | | $0 | $0 |
| Photography | $600 | $800 | $400 | | $1,800 | $1,800 |
| Print Materials | $200 | $0 | $0 | | $200 | $200 |
| Events/Networking | $0 | $50 | $0 | | $50 | $50 |
| Contractor/VA | $0 | $0 | $0 | | $0 | $0 |
| **Total Spend** | **$925** | **$975** | **$525** | | **$2,550** | **$2,550** |

---

## Implementation Notes

### Data Sources

| Data | Source | Collection Method |
|---|---|---|
| Listings, bookings, reviews, users | Supabase database | SQL queries (see below) |
| Website traffic, page views | Google Analytics 4 or Plausible | Manual export or API |
| Social media metrics | Platform native analytics | Manual entry weekly |
| Email metrics | ConvertKit / Mailchimp | Manual export |
| Ad spend and performance | Meta Ads Manager, Google Ads | Manual export |
| Outreach tracking | CRM (Notion/Airtable/HubSpot) | Manual entry |

### Supabase SQL Queries for Weekly Data Pull

```sql
-- Weekly GMV (run every Friday)
SELECT
    SUM(total_price) / 100.0 AS gmv_dollars,
    COUNT(*) AS booking_count,
    AVG(total_price) / 100.0 AS avg_booking_value
FROM bookings
WHERE status IN ('confirmed', 'completed')
AND created_at >= date_trunc('week', CURRENT_DATE);

-- Active listings count
SELECT COUNT(*) AS active_listings
FROM listings
WHERE status = 'active';

-- New listings this week
SELECT COUNT(*) AS new_listings
FROM listings
WHERE status = 'active'
AND created_at >= date_trunc('week', CURRENT_DATE);

-- Booking approval rate (last 30 days)
SELECT
    COUNT(*) FILTER (WHERE status IN ('approved', 'confirmed', 'completed'))::float
    / NULLIF(COUNT(*), 0) * 100 AS approval_rate_pct
FROM bookings
WHERE created_at >= CURRENT_DATE - INTERVAL '30 days';

-- Average host response time in hours
SELECT
    AVG(EXTRACT(EPOCH FROM (approved_at - created_at)) / 3600) AS avg_response_hours
FROM bookings
WHERE approved_at IS NOT NULL
AND created_at >= date_trunc('week', CURRENT_DATE);

-- Review stats
SELECT
    COUNT(*) AS total_reviews,
    ROUND(AVG(rating)::numeric, 1) AS avg_rating,
    COUNT(*) FILTER (WHERE created_at >= date_trunc('week', CURRENT_DATE)) AS reviews_this_week
FROM reviews;

-- User signups this week
SELECT
    COUNT(*) AS new_users,
    COUNT(*) FILTER (WHERE role IN ('host', 'both')) AS new_hosts,
    COUNT(*) FILTER (WHERE role IN ('renter', 'both')) AS new_renters
FROM profiles
WHERE created_at >= date_trunc('week', CURRENT_DATE);

-- Listings by space type
SELECT space_type, COUNT(*) AS count
FROM listings
WHERE status = 'active'
GROUP BY space_type
ORDER BY count DESC;

-- Revenue breakdown
SELECT
    SUM(total_price) / 100.0 AS total_gmv,
    SUM(service_fee) / 100.0 AS platform_revenue,
    SUM(host_payout) / 100.0 AS total_host_payouts,
    SUM(cleaning_fee) / 100.0 AS cleaning_fees,
    SUM(security_deposit) / 100.0 AS deposits_collected
FROM bookings
WHERE status IN ('confirmed', 'completed')
AND created_at >= date_trunc('week', CURRENT_DATE);
```

### Google Analytics 4 Events to Track

| Event Name | Parameters | Tracks |
|---|---|---|
| sign_up | method, role | New user registrations |
| listing_created | space_type, neighborhood | New listings |
| listing_viewed | listing_id, source | Listing page views |
| search_performed | filters_used, result_count | Search behavior |
| booking_requested | listing_id, total_price | Booking funnel entry |
| booking_confirmed | listing_id, total_price | Confirmed bookings |
| booking_completed | listing_id, total_price | Completed bookings |
| review_submitted | listing_id, rating | Review engagement |
| message_sent | booking_id | Messaging activity |
| favorite_added | listing_id | Save/bookmark behavior |
| venue_guide_downloaded | source | Lead magnet conversions |

### Alerts to Configure

| Condition | Action | Channel |
|---|---|---|
| New booking request | Notify founder immediately | Email + Slack |
| Host has not responded in 24 hours | Send host reminder email | Automated email |
| Review with rating below 3 stars | Flag for manual follow-up | Email to founder |
| New host signup | Trigger welcome email sequence | Automated email |
| Listing with 50+ views and 0 bookings | Flag for optimization review | Weekly report |
| Security deposit claim filed | Notify founder for review | Email + Slack |

### Spreadsheet Maintenance

- **Update every Friday** before end of business
- **Archive monthly** snapshots (duplicate tab, rename with month)
- **Review quarterly** to add or retire metrics that are no longer useful
- **Share read-only** with advisors and key partners for accountability
