'use client'
import { useToast } from '@/components/ui/use-toast';
import { verifySchema } from '@/schemas/verifySchema';
import { ApiResponse } from '@/types/ApiResponse.type';
import { zodResolver } from '@hookform/resolvers/zod';
import axios, { AxiosError } from 'axios';
import { useParams, useRouter } from 'next/navigation'
import React from 'react'
import { useForm } from 'react-hook-form';
import * as z from 'zod';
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


const VerifyAccount = () => {
    const router = useRouter();
    const param =  useParams<{username: string}>();
    const {toast} = useToast();
    
    const form = useForm<z.infer<typeof verifySchema>>({
      resolver: zodResolver(verifySchema),
    });

    const  onSubmit = async (data: z.infer<typeof verifySchema>) => {
      try {
        const response = await axios.post(`/api/verify-code` , {
            username: param.username,
            code: data.code
        })

        toast({
            title: 'Success',
            description: response.data.message
        })

        router.replace('sign-in')
      } catch (error) {
        console.error("Error in signup of user", error);
            const axiosError = error as AxiosError<ApiResponse>;
                let errorMessage = axiosError.response?.data.message;
                toast({
                  title: 'SignUp failed',
                  description: errorMessage,
                  variant: 'destructive'
                })
                
      }
    }
     
  return (
   <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <Card className="w-[400px]">
        <CardHeader>
          <CardTitle>Hey, {param.username} Verify your account.</CardTitle>
          <CardDescription>
            You are just a step away from verifying your account. The code has been sent to your email.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <div className="space-y-4">       
              <FormField
                control={form.control}
                name="code"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Verification Code</FormLabel>
                    <FormControl>
                      <Input placeholder="code" {...field} type="text" />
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
                Verify Account
              </Button>
            </div>
          </Form>
        </CardContent>
      </Card>
    </div>
  )
}

export default VerifyAccount
