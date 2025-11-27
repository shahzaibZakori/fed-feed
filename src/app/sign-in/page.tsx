'use client'

import {zodResolver} from '@hookform/resolvers/zod';
import {useForm} from 'react-hook-form';
import * as z from 'zod';
import { useToast } from '@/components/ui/use-toast';
import { useRouter } from 'next/navigation';
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { signInSchema } from '@/schemas/signInSchema';
import { signIn } from 'next-auth/react';


const page = () => {

// Requirements
   const {toast} = useToast();
   const router = useRouter(); 
  
// zod implementation

const form = useForm<z.infer<typeof signInSchema>>({
  resolver: zodResolver(signInSchema),
  defaultValues: {
    identifier: '',
    password: ''
  }
});


const onSubmit = async (data: z.infer<typeof signInSchema>) => {
 const result = await signIn('credentials', {
    redirect: false,
    identifier: data.identifier,
    password: data.password
  })

  if(result?.error){
    
    toast({
      title: 'SignIn failed',
      description: 'Incorrect usernamme or password',
      variant: 'destructive'
    })
  }
 
   if(result?.url){
    router.replace('/dashboard')
   }
}


  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <Card className="w-[400px]">
        <CardHeader>
          <CardTitle>SignIn to your account.</CardTitle>
          <CardDescription>
            Welcome back to  Fed Feed. Enter your details below to SignIn to your account.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <div className="space-y-4">
        
              
              <FormField
                control={form.control}
                name="identifier"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email/Username</FormLabel>
                    <FormControl>
                      <Input placeholder="email@example.com/username" {...field} type="text" />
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
                onClick={form.handleSubmit(onSubmit)}
              >
               SignIn
              </Button>
            </div>
          </Form>
        </CardContent>
      </Card>
    </div>
  )
}

export default page
