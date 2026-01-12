# 🚀 Quick Start Guide — Provisioning Dashboard

## Opening the Dashboard
Simply open `dash.html` in any modern browser:
```bash
open dash.html              # macOS
start dash.html             # Windows
xdg-open dash.html          # Linux
```

Or drag `dash.html` into your browser window.

---

## Interface Overview

### 1️⃣ **Top Bar** — Controls & Navigation
```
[📊 Dashboard Title] ← Year ← View (Monthly/Weekly/Yearly) [↻ Reset]
```
- **Year selector**: Filter entire dashboard to specific year
- **View selector**: Change time granularity (Monthly → Weekly)
- **Reset button**: Clear ALL filters and selections

### 2️⃣ **KPI Cards** — At-a-Glance Metrics
```
┌──────────────────────────────────────────────────────┐
│ Installations  │  Cancellations  │ Replacements │ Net  │
│     [12]       │       [3]       │      [4]     │ +9   │
│   40% share    │   10% share     │   13% share  │ YTD  │
└──────────────────────────────────────────────────────┘
```
- **Top Left 3**: Current month metrics with % of total activity
- **Top Right**: Net change (Installs − Cancellations) YTD
- **Badges**: Green = good, Red = concerning

### 3️⃣ **Trend Chart** — Historical Data
```
            ↑ Count
            │     ●  ●
        10  ├──●─●──●──●─
            │ ●        ●
         5  ├
            │
        0   └────────────────────► Time (Monthly)
            Jan  Feb  Mar  Apr...
```
- **Line chart** showing 3 series: Installations (blue), Cancellations (red), Replacements (yellow)
- **Click any point** to drill-down to that month → Updates all filters & table
- **Toggle view** (Monthly/Weekly) in header

### 4️⃣ **Breakdown Chart** (Right Side)
```
         ┌─────────────────┐
Count    │ [Inst] [Can] [Rep]
    8    │  ███    ██     ██
    6    │  ███    ██     ██
    4    │  ███    ██     ██
    2    │  ███    ██     ██
    0    └─────────────────┘
```
- **Bar chart** of selected period only (updates when you click trend chart)
- **Click any bar** to filter table by that event type
- Shows breakdown KPIs below (Total activity, Unique customers)

### 5️⃣ **Filter Panel** — Advanced Search
```
📋 Filters & Search
┌────────────────────────────────────────────┐
│ [Search...] [Event Type ▼] [From ━] [To ━] │
│ [⬇️ Export CSV] [✕ Clear Filters]         │
└────────────────────────────────────────────┘
```

**Features:**
- **Search box**: Find customer, device, or note text (real-time)
- **Event Type**: All | Installations | Cancellations | Replacements
- **Date Range**: From/To date pickers
- **Export**: Download filtered data as CSV
- **Clear**: Reset table filters only (keeps chart selection)

### 6️⃣ **Data Table** — Details & Analysis
```
┌──────────────┬──────────────┬───────────┬──────────┬─────────────────┐
│ DATE ⇅       │ CUSTOMER ⇅   │ EVENT ⇅   │ DEVICE ⇅ │ NOTES ⇅         │
├──────────────┼──────────────┼───────────┼──────────┼─────────────────┤
│ 2025-12-28   │ Harbor Retail│ ⚡ Replace│ DV-10301 │ Pre-year upgrade│
│ 2025-12-22   │ GreenField.. │ ✓ Install │ DV-10324 │ Distribution.. │
│ 2025-12-15   │ BlueWave... │ ✓ Install │ DV-10411 │ Clinic #5       │
│ ...          │ ...          │ ...       │ ...      │ ...             │
└──────────────┴──────────────┴───────────┴──────────┴─────────────────┘

Page 1 of 4  [← Previous] [Next →]  Show [25 ▼] per page
```

**Interactive Features:**
- **Click column headers** to sort (▼ first, then △)
- **Hover rows** for subtle highlight
- **Color badges** for event types
- **Pagination**: Navigate pages, adjust rows per page
- **Result count**: Shows total + current page

### 7️⃣ **Insights Panel** (Right Bottom)
```
💡 Insights & Tips
├─ Growth Check: Installs − Cancels = Net gain
├─ Spike Detection: Replacements ↑ = device issues
├─ Customer Health: Track satisfaction via event mix
└─ Action Items: Export for team review

📍 Current Selection: {"year": 2025, "view": "month", ...}
```
- **Business guidance**: What to look for in the data
- **Selection state**: Shows current filters in JSON format

---

## 🎯 Common Tasks

### Task: Find installations in Q1 2025
1. Year selector → **2025**
2. Search or Date Range → **From: 2025-01-01, To: 2025-03-31**
3. Event Type → **Installations**
4. Results appear in table ✓

### Task: Investigate why cancellations spiked in June
1. Click **June bar** on trend chart
2. Event Type → **Cancellations**
3. Review customer names and notes in table
4. **Export CSV** for team discussion

### Task: See which customer has most activity
1. Date from **2025-01-01** to today
2. **Sort by Customer** in table (click header)
3. Scan for repeating names

### Task: Compare monthly growth
1. View → **Monthly** (already default)
2. Review **Net YTD** KPI in top-right
3. Click chart points to see month-by-month breakdown

---

## 🎨 Color Legend

| Color | Meaning |
|-------|---------|
| 🔵 Blue | Installation / New device |
| 🔴 Red | Cancellation / Device removed |
| 🟡 Yellow | Replacement / Device swapped |
| 🟢 Green | Positive metric (growth, high installs) |
| 🟠 Orange | Warning metric (high cancellations) |

---

## 💾 Data Export

**Export Format:** CSV (Excel-compatible)

Columns exported:
- Date
- Customer
- Event (Installation/Cancellation/Replacement)
- Device ID
- Notes

**Filename:** `provisioning_[YEAR]_[VIEW]_[DATE].csv`

Example: `provisioning_2025_month_2025-01-02.csv`

---

## 🔄 State & Persistence

**Current State Display:**
All selections are shown at bottom-right of screen:
```
📍 Current Selection:
{"year": 2025, "view": "month", "period": "Mar 2025", "type": "all types"}
```

**Important Notes:**
- State resets when you refresh the page (no localStorage yet)
- All filtering is client-side (instant, no loading)
- Chart updates trigger table updates automatically

---

## ⚡ Pro Tips

1. **Use date range + search** together for precise investigations
2. **Click chart bars** instead of using dropdowns for faster filtering
3. **Change page size to 50/100** for bulk export
4. **Export then sort in Excel** for team-level analysis
5. **Reset button** is fastest way to start fresh
6. **Mobile-friendly**: Works on iPad/tablet in landscape mode

---

## ❓ FAQs

**Q: Why does resetting the view change my date filters?**
A: The "Reset" button clears both chart selections AND table filters. Use "Clear Filters" button (in filter panel) to keep chart selection.

**Q: Can I edit the data in the table?**
A: No, this is a read-only analytics dashboard. Export to Excel if you need to edit.

**Q: How do I add new events?**
A: Edit the `EVENTS` array in the JavaScript (around line 540) with new event objects.

**Q: Does this save my filters?**
A: Not yet—refresh resets everything. You can add localStorage if needed.

**Q: Can I connect this to a real database?**
A: Yes! Replace the mock `EVENTS` array with an API fetch() call.

---

## 🎓 Learning Resources

**To modify this dashboard:**

1. **Add new metrics**: Update KPI render functions (~line 1207)
2. **Change colors**: Edit CSS variables at top of `<style>` tag (lines 8-22)
3. **Adjust pagination**: Change `pageSize` default (line 636)
4. **Add export formats**: Extend `toCSV()` function (~line 1040)
5. **Integrate API**: Replace mock data with fetch() call (line 620)

---

*Version 2.0 — Enhanced for Professional Use*
