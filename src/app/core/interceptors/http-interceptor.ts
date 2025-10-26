import { HttpInterceptorFn } from '@angular/common/http';
import { SKIP_AUTH } from '@feature/services/auth';

export const httpInterceptor: HttpInterceptorFn = (req, next) => {
  const skipAuth = req.context.get(SKIP_AUTH);
  
  if(skipAuth){
    return next(req);
  }

  const requestClone = req.clone({
    setHeaders: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${localStorage.getItem('token')}`
    }
  })
  return next(requestClone);
};
