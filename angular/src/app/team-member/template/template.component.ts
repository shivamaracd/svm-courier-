import { Component, OnInit } from '@angular/core';
import { MenuItem } from '../../views/layout/sidebar/menu.model';
import { TeamMemberService } from '../team-member.service';
import { ActivatedRoute } from '@angular/router';
import { Router } from '@angular/router';

@Component({
  selector: 'app-template',
  templateUrl: './template.component.html',
  styleUrls: ['./template.component.scss']
})
export class TemplateComponent implements OnInit {
  menuItems: MenuItem[] = [];
  editingItem: MenuItem | null = null;
  userId: number = 1; // This should come from your auth service or route parameter

  constructor(private teamMemberService: TeamMemberService, private route: ActivatedRoute, private router: Router) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.userId = +params['id'];
      console.log("userId:::::::", this.userId);
      this.loadMenu(this.userId);
    });
  }

  loadMenu(userId: number): void {
    this.teamMemberService.getUserMenu(userId).subscribe({
      next: (response: { error: number; data: MenuItem[] }) => {
        if (response.error === 0) {
          console.log(response.data);
          this.menuItems = response.data;
        }
      },
      error: (error: unknown) => {
        console.error('Error loading menu:', error);
      }
    });
  }

  editItem(item: MenuItem): void {
    this.editingItem = { ...item };
  }

  cancelEdit(): void {
    this.editingItem = null;
  }

  saveItem(item: MenuItem): void {
    const index = this.menuItems.findIndex(m => m.label === item.label);
    if (index !== -1) {
      this.menuItems[index] = { ...item };
    } else {
      this.menuItems.push({ ...item });
    }
    this.saveMenu();
    this.editingItem = null;
  }

  toggleActive(item: MenuItem): void {
    item.isActive = !item.isActive;
    this.saveMenu();
  }

  addSubItem(item: MenuItem): void {
    if (!item.subItems) {
      item.subItems = [];
    }
    item.subItems.push({
      label: 'New Sub Item',
      link: '',
      isActive: true
    });
    this.saveMenu();
  }

  removeSubItem(item: MenuItem, subIndex: number): void {
    if (item.subItems) {
      item.subItems.splice(subIndex, 1);
      if (item.subItems.length === 0) {
        delete item.subItems;
      }
      this.saveMenu();
    }
  }

  addMenuItem(): void {
    const newItem: MenuItem = {
      label: 'New Menu Item',
      icon: 'home',
      isActive: true
    };
    this.menuItems.push(newItem);
    this.editItem(newItem);
  }

  removeMenuItem(index: number): void {
    this.menuItems.splice(index, 1);
    this.saveMenu();
  }

  saveMenu(): void {
    this.teamMemberService.updateUserMenu(this.userId, this.menuItems).subscribe({
      next: (response: { error: number }) => {
        if (response.error === 0) {
          console.log('Menu saved successfully');
        }
      },
      error: (error: unknown) => {
        console.error('Error saving menu:', error);
      }
    });
  }

  onBack(): void {
    this.router.navigate(['/team/edit/' + this.userId]);
  }
}
