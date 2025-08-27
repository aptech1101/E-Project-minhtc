# Font Awesome Migration & Unification

## Overview

This project has been migrated from multiple duplicate Font Awesome 3.2.1 installations to a single, unified Font Awesome 6.5.1 setup.

## What Was Changed

### Before
- **Font Awesome Version**: 3.2.1 (from 2013)
- **Multiple Duplicates**: Each HTML page had its own copy of `font-awesome.css`
- **File Locations**: 
  - `homepage_files/font-awesome.css`
  - `buy-tickets_files/font-awesome.css`
  - `dining_files/font-awesome.css`
  - `employment_files/font-awesome.css`
  - `groups_files/font-awesome.css`
  - `keansburg-park_files/font-awesome.css`
  - `media-press_files/font-awesome.css`
  - `plan-visit_files/font-awesome.css`
  - `privacy-policy_files/font-awesome.css`
  - `runaway-rapids_files/font-awesome.css`

### After
- **Font Awesome Version**: 6.5.1 (latest stable)
- **Single Source**: All pages now use `assets/css/font-awesome-unified.css`
- **CDN Integration**: Uses Font Awesome CDN for better performance
- **Backward Compatibility**: Includes compatibility layer for old icon classes

## Files Modified

### Updated HTML Files
All main HTML files now reference the unified Font Awesome CSS:

- `homepage.html`
- `index.html`
- `buy-tickets.html`
- `dining.html`
- `employment.html`
- `groups.html`
- `keansburg-park.html`
- `media-press.html`
- `plan-visit.html`
- `privacy-policy.html`
- `runaway-rapids.html`

### New Files Created
- `assets/css/font-awesome-unified.css` - Unified Font Awesome setup
- `cleanup-font-awesome.js` - Analysis script for old files
- `cleanup-font-awesome.sh` - Cleanup script for old files
- `FONT_AWESOME_MIGRATION.md` - This documentation

## Compatibility Features

The unified CSS includes:

### 1. Font Awesome 6.5.1 CDN
```css
@import url('https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css');
```

### 2. Legacy Class Support
```css
/* Support for old .fa class */
.fa {
  font-family: "Font Awesome 6 Free";
  font-weight: 900;
}

/* Support for old icon- prefix */
[class^="icon-"],
[class*=" icon-"] {
  font-family: "Font Awesome 6 Free";
  font-weight: 900;
}
```

### 3. Icon Mappings
Comprehensive mapping of Font Awesome 3.x icon names to 6.x unicode values:
- `icon-home` → `\f015`
- `icon-user` → `\f007`
- `icon-search` → `\f002`
- And many more...

## Benefits

1. **Performance**: Single CDN source instead of multiple local files
2. **Maintenance**: One place to update Font Awesome
3. **Modern Features**: Access to latest Font Awesome icons and features
4. **Compatibility**: Existing icon usage continues to work
5. **File Size**: Reduced overall project size by removing duplicates

## Cleanup

### Analyze Old Files
```bash
node cleanup-font-awesome.js
```

### Remove Old Files
```bash
./cleanup-font-awesome.sh
```

## Icon Usage

### Modern Font Awesome 6.x
```html
<!-- Solid icons -->
<i class="fas fa-home"></i>
<i class="fas fa-user"></i>

<!-- Regular icons -->
<i class="far fa-heart"></i>

<!-- Brand icons -->
<i class="fab fa-facebook"></i>
```

### Legacy Support (still works)
```html
<!-- Old Font Awesome 3.x style -->
<i class="icon-home"></i>
<i class="icon-user"></i>
<i class="fa fa-home"></i>
```

## Migration Notes

- No breaking changes to existing icon usage
- All old icon classes continue to work
- New icons are available for future use
- Performance improved through CDN delivery
- Reduced maintenance overhead

## Future Updates

To update Font Awesome in the future:

1. Update the CDN URL in `assets/css/font-awesome-unified.css`
2. Test existing icons still work
3. Update icon mappings if needed
4. Deploy changes

## Commit Message

```
chore(icons): unify Font Awesome to single version

- Migrate from Font Awesome 3.2.1 to 6.5.1
- Remove duplicate Font Awesome includes across all pages
- Add compatibility layer for legacy icon classes
- Use CDN for better performance
- Create unified CSS file at assets/css/font-awesome-unified.css
- Update all HTML files to reference unified CSS
- Add cleanup scripts for old Font Awesome files
```
