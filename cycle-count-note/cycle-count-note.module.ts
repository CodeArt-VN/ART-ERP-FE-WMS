import { IonicStandaloneModule } from '@app/ionic-standalone';
import { RouterModule } from '@angular/router';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CycleCountNotePage } from './cycle-count-note.page';
import { ShareModule } from 'src/app/share.module';

@NgModule({
	imports: [IonicStandaloneModule, CommonModule, FormsModule, ReactiveFormsModule, ShareModule, RouterModule.forChild([{ path: '', component: CycleCountNotePage }])],
	declarations: [CycleCountNotePage],
})
export class CycleCountNotePageModule {}
