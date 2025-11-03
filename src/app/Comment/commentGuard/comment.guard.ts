import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, ResolveFn, RouterStateSnapshot } from '@angular/router';
import { CommentService } from '../comment.service';
import { interComment } from '../comment.interface';

export const commentGuardResolve: ResolveFn<interComment[]> = (route: ActivatedRouteSnapshot, state: RouterStateSnapshot) => {
  return inject(CommentService).getComments();
};
