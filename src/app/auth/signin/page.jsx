'use client';
import { authClient } from '@/lib/auth-client';
import { Check } from '@gravity-ui/icons';
import { useRouter } from 'next/navigation';
import { Eye, EyeSlash } from '@gravity-ui/icons';
import { Button, InputGroup, Label, TextField, FieldError, Form, Input } from '@heroui/react';
import { useState } from 'react';
// import { Description,  } from '@heroui/react';

const SignInPage = () => {
  const router = useRouter();
  const [isVisible, setIsVisible] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const userData = Object.fromEntries(formData.entries());

    const { data, error } = await authClient.signIn.email(
      {
        email: userData.email,
        password: userData.password,
        rememberMe: true,
        callbackURL: '/',
      },
      {
        onSuccess: () => {
          router.push('/');
          router.refresh();
        },
        onError: (ctx) => {
          alert(ctx.error.message || 'Sign in failed');
        },
      },
    );
  };

  return (
    <div className="max-w-6xl mx-auto mt-10">
      <h2 className="text-2xl font-semibold mb-8">Please Sign In</h2>
      <div>
        <Form className="flex w-96 flex-col gap-4" onSubmit={onSubmit}>
          {/* email */}
          <TextField
            isRequired
            name="email"
            type="email"
            validate={(value) => {
              if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(value)) {
                return 'Please enter a valid email address';
              }
              return null;
            }}
          >
            <Label>Email</Label>
            <Input name="email" placeholder="Enter your email" />
            <FieldError />
          </TextField>
          {/* password */}

          {/* <TextField
            isRequired
            minLength={8}
            name="password"
            type="password"
            validate={(value) => {
              if (value.length < 8) {
                return 'Password must be at least 8 characters';
              }
              if (!/[A-Z]/.test(value)) {
                return 'Password must contain at least one uppercase letter';
              }
              if (!/[0-9]/.test(value)) {
                return 'Password must contain at least one number';
              }
              return null;
            }}
          >
            <Label>Password</Label>
            <Input name="password" placeholder="Enter your password" />
            <Description>
              Must be at least 8 characters with 1 uppercase and 1 number
            </Description>
            <FieldError />
          </TextField> */}

          <TextField
            isRequired
           className="w-full max-w-96" name="password">
            <Label>Password</Label>
            <InputGroup>
              <InputGroup.Input
                className="w-full max-w-96"
                type={isVisible ? 'text' : 'password'}
                name='password'
                placeholder="Enter your password"
              />
              <InputGroup.Suffix className="pr-0">
                <Button
                  isIconOnly
                  aria-label={isVisible ? 'Hide password' : 'Show password'}
                  size="sm"
                  variant="ghost"
                  onPress={() => setIsVisible(!isVisible)}
                >
                  {isVisible ? (
                    <Eye className="size-4" />
                  ) : (
                    <EyeSlash className="size-4" />
                  )}
                </Button>
              </InputGroup.Suffix>
            </InputGroup>
          </TextField>
          <div className="flex gap-2">
            <Button type="submit">
              <Check />
              Submit
            </Button>
            <Button type="reset" variant="secondary">
              Reset
            </Button>
          </div>
        </Form>
      </div>
    </div>
  );
};

export default SignInPage;
