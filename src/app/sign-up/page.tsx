'use client'

import {zodResolver} from '@hookform/resolvers/zod';
import {useForm} from 'react-hook-form';
import * as z from 'zod';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import {useDebounceCallback} from 'usehooks-ts'
import {Loader2} from 'lucide-react'
import { useToast } from '@/components/ui/use-toast';
import { useRouter } from 'next/navigation';
import { signUpSchema } from '@/schemas/signUpSchema';
import axios, {AxiosError} from 'axios'
import { ApiResponse } from '@/types/ApiResponse.type';
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";


const page = () => {

 // States
  const [username, setusername] = useState('');
  const [usernameMessage, setUsernameMessage] = useState('');
  const [isCheckingUsername, setIsCheckingUsername] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

// Requirements
   const {toast} = useToast();
   const router = useRouter(); 
   const debounced = useDebounceCallback(setusername, 300);

// zod implementation

const form = useForm<z.infer<typeof signUpSchema>>({
  resolver: zodResolver(signUpSchema),
  defaultValues: {
    username: '',
    email: '',
    password: ''
  }
});

useEffect(() => {
  const checkUsernameUnique = async () => {
    if(username){
      setIsCheckingUsername(true);
      setUsernameMessage('');
      try {
        const response = await axios.get(`/api/check-username-unique?username=${username}`);
        setUsernameMessage(response.data.message)
      } catch (error) {
        const axiosError = error as AxiosError<ApiResponse>;
        setUsernameMessage(
          axiosError.response?.data.message?? "Error checking username"
        )
      }finally{
      setIsCheckingUsername(false)
      }
    }
  }
  checkUsernameUnique();
},[username])

const onSubmit = async (data: z.infer<typeof signUpSchema>) => {
  setIsSubmitting(true)
  try {
    const response = await axios.post<ApiResponse>('/api/sign-up', data)
    toast({
     title: 'Success',
     description: response.data.message
    })
    router.replace(`/verify/${username}`)
    setIsSubmitting(false)
  } catch (error) {
    console.error("Error in signup of user", error);
    const axiosError = error as AxiosError<ApiResponse>;
        let errorMessage = axiosError.response?.data.message;
        toast({
          title: 'SignUp failed',
          description: errorMessage,
          variant: 'destructive'
        })
        setIsSubmitting(false);
  }
}


  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <Card className="w-[400px]">
        <CardHeader>
          <CardTitle>Create an account</CardTitle>
          <CardDescription>
            Get started with Fed Feed. Enter your details below to create your account.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <div className="space-y-4">
              <FormField
                control={form.control}
                name="username"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Username</FormLabel>
                    <FormControl>
                      <Input 
                        placeholder="username" 
                        {...field} 
                        onChange={(e) => {
                          field.onChange(e);
                          debounced(e.target.value);
                        }}
                      />
                    </FormControl>
                    {usernameMessage && (
                      <FormDescription className={usernameMessage.includes('available ') ? 'text-green-600' : 'text-red-600'}>
                        {usernameMessage}
                      </FormDescription>
                    )}
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input placeholder="email@example.com" {...field} type="email" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Password</FormLabel>
                    <FormControl>
                      <Input placeholder="••••••••" type="password" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button 
                type="submit" 
                className="w-full"
                disabled={isSubmitting || isCheckingUsername}
                onClick={form.handleSubmit(onSubmit)}
              >
                {isSubmitting ? ((<><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Creating account...</>)) : ("Create account")}
              </Button>
            </div>
          </Form>
        </CardContent>
        <CardFooter className="flex justify-center">
          <p className="text-sm text-gray-600">
            Already have an account?{" "}
            <Link href="/auth/sign-in" className="text-primary hover:underline font-medium">
              Sign in
            </Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  )
}

export default page
