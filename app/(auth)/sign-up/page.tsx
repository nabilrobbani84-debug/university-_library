import AuthForm from '@/components/AuthForm'
import { signInS  chema } from '@/lib/validations'
import React from 'react'

const page = () => (
  
  <AuthForm
      type="SIGN_IN"
      schema={signInSchema}
      defaultValues={{
        email: "",
        password: "",
    }}
  />
);

export default page