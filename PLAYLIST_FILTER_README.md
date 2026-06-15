# Playlist Filter Feature

## Overview

The Playlist Filter feature allows users to filter YouTube playlist videos based on various criteria to customize their viewing experience. It also displays the first 10 videos from the current playlist with their thumbnails and titles for easy preview.

## Features

### Playlist Video Display

- Shows the first 10 videos from the current YouTube playlist
- Displays video thumbnails, titles, and duration
- Shows video index numbers for easy reference
- Automatically detects when you're on a YouTube playlist page
- Works with both playlist pages and playlist sidebars

### Duration Filtering

- Filter videos by minimum and maximum duration
- Duration range: 0 - 7200 seconds (2 hours)
- Adjustable in 60-second increments

### View Count Filtering

- Filter videos by minimum and maximum view count
- View range: 0 - 100 million views
- Adjustable increments for fine-tuning

### Upload Date Filtering

- Filter videos by upload date with predefined ranges:
  - Last hour
  - Today
  - This week
  - This month
  - This year

### Keyword Filtering

- Include specific keywords: Videos must contain at least one of these keywords
- Exclude specific keywords: Videos containing these keywords will be filtered out
- Keywords can be entered one per line in text areas

### Additional Filters

- Hide watched videos: Remove videos that have already been viewed
- Hide videos from subscriptions: Filter out videos from channels you're subscribed to

## Usage

1. Open the ImprovedTube extension menu
2. Click on "Playlist Filter" from the main menu
3. Click the "Load Videos" button to fetch videos from the current YouTube playlist
4. The first 10 videos will be displayed with thumbnails, titles, and durations
5. Configure your desired filters using the various options:
   - Toggle individual filter types on/off
   - Adjust sliders for duration and view count ranges
   - Select date ranges from dropdown
   - Enter keywords in text areas (one per line)
6. Click "Apply Filters" to activate your filter settings
7. Use "Reset Filters" to return all settings to default values

## How It Works

### Video Loading Process

1. **Initial State**: The page shows a "Load Videos" button and instructions
2. **Loading**: Click the button to fetch playlist data from the current YouTube tab
3. **Display**: Videos are displayed with thumbnails, titles, and duration information
4. **Error Handling**: If no playlist is detected, an error message is shown with a "Try Again" option

## Technical Implementation

### Files Added

- `/menu/skeleton-parts/playlist-filter.js` - Main feature logic and UI structure
- `/menu/styles/playlist-filter.css` - Styling for the playlist filter interface

### Files Modified

- `/menu/index.html` - Added script and CSS references
- `/_locales/en/messages.json` - Added localization strings for new UI elements

### Integration

The feature integrates with the existing ImprovedTube skeleton framework and follows the same patterns as other extension features like blocklist and playlist management.

## Localization Support

All user-facing text supports the extension's localization system. New text keys have been added to the English locale file and can be translated to other supported languages.

## Browser Compatibility

Compatible with all browsers supported by ImprovedTube (Chrome, Firefox, Edge, etc.) using Manifest V3.
