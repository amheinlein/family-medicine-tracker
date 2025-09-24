# Family Medicine Tracker

A cross-platform mobile and web application built with [Expo](https://expo.dev/), [React Native](https://reactnative.dev/), and [Redux Toolkit](https://redux-toolkit.js.org/).  
---

## 📋 Overview

The **Family Medicine Tracker** helps families keep track of medications, doctors, pharmacies, and prescriptions. It is designed to provide a clear dashboard of all family members, their medications, and upcoming refill needs.

### Key Features
- 👨‍👩‍👧 Manage **Family Members** with basic details (name, age, primary doctor)
- 💊 Manage **Medications** tied to family members, doctors, and pharmacies
  - Supports **recurring medications** with inventory tracking  
  - "Available Soon" dashboard to highlight meds running low  
  - One-click **"Filled"** action to reset quantities to full
- 🏥 Manage **Doctors** with specialty type (Primary Care, Psychiatrist, …)
- 🏪 Manage **Pharmacies** with name and contact info
- ⚙️ **Settings Screen**:
  - Restore app state from default configuration
  - Export current state to JSON (works on Web + iOS/Android share sheets)
- 🔄 Data persisted locally using AsyncStorage

---

## 🏗️ Architecture & Design

- **State Management**: [Redux Toolkit](https://redux-toolkit.js.org/) with slices for each entity (family members, medications, doctors, pharmacies).
- **Persistence**: Local state synced with [AsyncStorage](https://react-native-async-storage.github.io/async-storage/).
- **Navigation**: [React Navigation](https://reactnavigation.org/) stack navigation.
- **Entity Linking**: 
  - Medications are linked to a **family member**, a **doctor**, and a **pharmacy**.
  - Family members can specify a **primary doctor**.
- **Cross-platform Utilities**:
  - `confirmAsync`: consistent confirm dialogs across iOS, Android, and Web
  - `notify`: toast/snackbar feedback across platforms
  - `exportSnapshot`: save current state to JSON for external backup or editing

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) ≥ 18
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)
- [Expo CLI](https://docs.expo.dev/get-started/installation/)

### Installation
```bash
git clone https://github.com/amheinlein/family-medicine-tracker.git
cd family-medicine-tracker
npm install

