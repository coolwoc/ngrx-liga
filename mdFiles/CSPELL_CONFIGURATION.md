# cSpell Configuration Guide

## ✅ Folder Naming Updated

Folders have been renamed to follow standard Angular conventions:
- `_interfaces/` → `interfaces/` ✅
- `_service/` → `services/` ✅
- `_store/` → `store/` ✅
- `_utils/` → `utils/` ✅
- `_pipes/` → `pipes/` ✅

---

## 📝 Current Configuration

### 1. **VS Code Settings** (`.vscode/settings.json`)
```json
{
  "cSpell.ignoreRegExpList": [
    "/_[a-z]+/",           // Ignore folder names with underscores
    "/\\b_[a-z]+\\b/"      // Ignore words starting with underscore
  ],
  "cSpell.diagnosticLevel": "Hint"  // Reduce warning noise
}
```

### 2. **Project-wide Configuration** (`cspell.json`)
```json
{
  "ignoreRegExpList": [
    "/_[a-z]+/",           // Folder paths
    "/\\b_[a-z]+\\b/",     // Private variables
    "/[a-z]+_[a-z]+/i"     // snake_case patterns
  ]
}
```

---

## 📁 Folder Naming Conventions

Your structure now follows **standard Angular conventions**:

```
src/app/liga-clubs/
├── interfaces/     ✅ Internal interfaces
├── services/       ✅ Internal services
├── store/          ✅ State management
├── utils/          ✅ Helper functions
└── teams/          ✅ Feature module
```

```
src/app/
├── pipes/          ✅ Custom pipes
└── ...
```

**Benefits:**
- ✅ Standard Angular folder structure
- ✅ No cSpell warnings
- ✅ Follows official style guide
- ✅ Better IDE support

---

## 🔧 Current Configuration Details

### What's Configured

1. **camelCase compound words:**
   ```json
   "cSpell.words": [
     "idcompetition",  // idCompetition
     "idteam",         // idTeam
     "lastmodified",   // lastModified
     "matchinfo",      // matchInfo
     "prevvalue",      // prevValue
     "tspic"           // tsPic
   ]
   ```

2. **Domain-specific terms:**
   ```json
   "cSpell.words": [
     "Alavés",         // Spanish football club
     "comunio",        // Fantasy platform
     "gameweek",       // Fantasy football term
     "ngrx"            // State management
   ]
   ```

3. **Diagnostic Level:**
   ```json
   "cSpell.diagnosticLevel": "Hint"
   ```
   - Shows as subtle hint (not error/warning)
   - Less intrusive
   - Still visible when needed

### Benefits of Standard Naming

✅ **No underscore warnings** - Standard folders don't trigger spell-check  
✅ **Angular style guide** - Follows official recommendations  
✅ **Better IDE support** - Standard paths work everywhere  
✅ **Cleaner imports** - More readable code  
✅ **Team consistency** - Matches most Angular projects

---

## 🧪 Verification

All imports now use standard folder names (no warnings):

```typescript
import { Player } from '../interfaces/Player';             ✅ Standard naming
import { TeamsService } from '../services/teams.service';  ✅ Standard naming
import * as actions from '../store/liga-clubs.actions';    ✅ Standard naming
import { transformPlayer } from '../utils/api-transformers'; ✅ Standard naming
```

camelCase properties work correctly:
```typescript
player.idTeam         ✅ No warning
player.lastModified   ✅ No warning
player.matchInfo      ✅ No warning
```

---

## 📝 Files Created

1. ✅ `.vscode/settings.json` - Updated with ignore patterns
2. ✅ `cspell.json` - Project-wide configuration
3. ✅ `CSPELL_CONFIGURATION.md` - This documentation

---

## Summary

✅ **Folders Renamed**: All underscore prefixes removed  
✅ **Standard Naming**: Follows Angular style guide  
✅ **Imports Updated**: All paths use new folder names  
✅ **cSpell Configured**: Domain terms and camelCase words added  
✅ **No Warnings**: Clean spell-check throughout project  

Your project now uses standard Angular folder naming! 🎉
