import React from 'react'
import { Route, Routes } from 'react-router'
import HomeScreen from './Screens/HomeScreen'
import { LoginScreen } from './Screens/LoginScreen'
import RegisterScreen from './Screens/RegisterScreen'
import NotFoundScreen from './Screens/NotFoundScreen'
import ContactDetailScreen from './Screens/ContactDetailScreen'
import ContactProfileScreen from './Screens/ContactProfileScreen'
import NewContactScreen from './Screens/NewContactScreen'
import { ContactDetailContextProvider } from './Context/ContactDetailContext'
import './index.css'

export default function App() {
  return (
    <Routes>

      <Route
        path='/'
        element={<HomeScreen />}
      />
      <Route
        path='/home'
        element={<HomeScreen />}
      />
      <Route
        path='/login'
        element={<LoginScreen />}
      />
      <Route
        path='/register'
        element={<RegisterScreen />}
      />
      <Route
        path='/new-contact'
        element={<NewContactScreen />}
      />

      <Route element={<ContactDetailContextProvider />}>

        <Route
          path='/contact/:contact_id'
          element={<ContactDetailScreen />}
        />
        <Route
          path='/contact/:contact_id/profile'
          element={<ContactProfileScreen />}
        />

      </Route>

      <Route
        path='/*'
        element={<NotFoundScreen />}
      />

    </Routes>
  )
}
