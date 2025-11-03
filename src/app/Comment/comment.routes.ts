import { Routes } from "@angular/router";
import { CommentComponent } from "./comment.component";
import { commentGuardResolve } from "./commentGuard/comment.guard";


export const CommentRoutes: Routes = [
    {path: '', component: CommentComponent, resolve: {theComment: commentGuardResolve}}
]