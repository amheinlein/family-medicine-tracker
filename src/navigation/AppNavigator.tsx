import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from '../screens/HomeScreen';
import AddMedicationScreen from '../screens/AddMedicationScreen';
import AddFamilyMemberScreen from '../screens/AddFamilyMemberScreen';

import ManageFamilyMembersScreen from '../screens/ManageFamilyMembersScreen.tsx';
import EditFamilyMemberScreen from '../screens/EditFamilyMemberScreen';

import ManageMedicationsScreen from '../screens/ManageMedicationsScreen';
import EditMedicationScreen from '../screens/EditMedicationScreen';

import ManagePharmaciesScreen from '../screens/ManagePharmaciesScreen';
import AddPharmacyScreen from '../screens/AddPharmacyScreen';

import ManageDoctorsScreen from '../screens/ManageDoctorsScreen';
import AddDoctorScreen from '../screens/AddDoctorScreen';

import SettingsScreen from '../screens/SettingsScreen';

export type RootStackParamList = {
  Home: undefined;

  // Members
  ManageFamilyMembers: undefined;
  AddFamilyMember: undefined;
  EditFamilyMember: { id: string };

  // Medications
  ManageMedications: undefined;
  AddMedication: undefined;
  EditMedication: { id: string };

  // Pharmacies
  ManagePharmacies: undefined;
  AddPharmacy: undefined;

  // Doctors
  ManageDoctors: undefined;
  AddDoctor: undefined;

  //Settings
  Settings: undefined; // <-- add
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Family Medicine Tracker' }} />

        <Stack.Screen name="ManageFamilyMembers" component={ManageFamilyMembersScreen} options={{ title: 'Family Members' }} />
        <Stack.Screen name="AddFamilyMember" component={AddFamilyMemberScreen} options={{ title: 'Add Family Member' }} />
        <Stack.Screen name="EditFamilyMember" component={EditFamilyMemberScreen} options={{ title: 'Edit Family Member' }} />

        <Stack.Screen name="ManageMedications" component={ManageMedicationsScreen} options={{ title: 'Medications' }} />
        <Stack.Screen name="AddMedication" component={AddMedicationScreen} options={{ title: 'Add Medication' }} />
        <Stack.Screen name="EditMedication" component={EditMedicationScreen} options={{ title: 'Edit Medication' }} />

        <Stack.Screen name="ManagePharmacies" component={ManagePharmaciesScreen} options={{ title: 'Pharmacies' }} />
        <Stack.Screen name="AddPharmacy" component={AddPharmacyScreen} options={{ title: 'Add Pharmacy' }} />

        <Stack.Screen name="ManageDoctors" component={ManageDoctorsScreen} options={{ title: 'Doctors' }} />
        <Stack.Screen name="AddDoctor" component={AddDoctorScreen} options={{ title: 'Add Doctor' }} />

        <Stack.Screen name="Settings" component={SettingsScreen} options={{ title: 'Settings' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
