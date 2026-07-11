import { Component, OnInit, ViewChild, ElementRef, AfterViewInit, Renderer2, Inject } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import MetisMenu from 'metismenujs';
import { MenuItem, SubMenuItem } from './menu.model';
import { Router, NavigationEnd } from '@angular/router';
import { AuthService } from '../../pages/auth/auth.service';
import { MenuService } from '../../../services/menu.service';
import { CookieService } from 'src/app/authentication/core/cookie.service';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent implements OnInit, AfterViewInit {
  public authkey: any;
  @ViewChild('sidebarToggler') sidebarToggler!: ElementRef;
  menuItems: MenuItem[] = [];
  @ViewChild('sidebarMenu') sidebarMenu!: ElementRef;

  menu: any = [

    {
      "label": "Workspace",
      "icon": "home",
      "link": "/dashboard",
      "isActive": true
    },

    {
      "label": "Users & Permissions",
      "icon": "users",
      "link": "/team/team",
      "isActive": true
    },
    {
      "label": "Client",
      "icon": "user",
      "link": "/client/client",
      "isActive": true
    },
    {
      "label": "Branch",
      "icon": "calendar",
      "link": "/branch/branch",
      "isActive": true
    },
    {
      "label": "Vendor",
      "icon": "users",
      "link": "/vander/vander",
      "isActive": true
    },
    {
      "label": "Booking Master",
      "icon": "calendar",
      "subItems": [
        {
          "label": "Booking",
          "link": "/shipment/add",
          "isActive": true
        },

        {
          "label": "Booking Import",
          "link": "/shipment/import",
          "isActive": true
        },
        {
          "label": "Booking Report",
          "link": "/shipment/shipment",
          "isActive": true
        },
        {
          "label": "Booking Update",
          "link": "/shipment/update",
          "isActive": true
        }
      ]
    },

    {
      "label": "Manifest Master",
      "icon": "file-text",
      "subItems": [
        {
          "label": "Manifest to Forworder",
          "link": "/manifests/manifest-to-forworder",
          "isActive": true
        },
        {
          "label": "Manifest to Branch",
          "link": "/manifests/manifest-to-branch",
          "isActive": true
        },
        {
          "label": "Manifest DRS",
          "link": "/manifests/manifest-to-drs",
          "isActive": true
        }
      ]
    },
    {
      "label": "Delivery Master",
      "icon": "truck",
      "subItems": [
        {
          "label": "Delivery",
          "link": "/delivery/add",
          "isActive": true
        },
        {
          "label": "Delivery Import",
          "link": "/delivery/delivery-import",
          "isActive": true
        },
        {
          "label": "Delivery Report",
          "link": "/delivery/delivery-report",
          "isActive": true
        },
        {
          "label": "Delivery Update",
          "link": "/delivery/delivery-update",
          "isActive": true
        }
      ]
    },

    {
      "label": "Report",
      "icon": "bar-chart-2",
      "subItems": [
        {
          "label": "Pickup Report",
          "link": "/report/picup-report",
          "isActive": true
        },
        {
          "label": "MIS Report",
          "link": "/report/mis-report",
          "isActive": true
        },
        {
          "label": "Status Report",
          "link": "/report/status-report",
          "isActive": true
        }
      ]
    },
    {
      "label": "Print",
      "icon": "printer",
      "subItems": [
        {
          "label": "Receipt Report Print",
          "link": "/report/pickup-report-print",
          "isActive": true
        },
        {
          "label": "MIS Report Print",
          "link": "/report/mis-report-print",
          "isActive": true
        },
        {
          "label": "DRS Print",
          "link": "/report/drs-report",
          "isActive": true
        }
      ]
    },
    {
      "label": "Views",
      "icon": "eye",
      "link": "/report/deliveries",
      "isActive": true
    }
  ];

  constructor(
    @Inject(DOCUMENT) private document: Document,
    private renderer: Renderer2,
    private router: Router,
    public auth: AuthService,
    private menuService: MenuService,
    private cookieService: CookieService
  ) {
    // Get token from cookies
    this.authkey = this.cookieService.getCookie("token");
    
    router.events.forEach((event) => {
      if (event instanceof NavigationEnd) {
        this._activateMenuDropdown();
        if (window.matchMedia('(max-width: 991px)').matches) {
          this.document.body.classList.remove('sidebar-open');
        }
      }
    });
  }

  ngOnInit(): void {
    // Get userId from cookies instead of sessionStorage
    const userId = this.cookieService.getCookie('iduser');
    if (userId) {
      // this.menuItems = this.menu;

      this.menuService.getUserMenu(userId).subscribe({
        next: (menu: any) => {
          console.log("Menu:::::::", menu);
          this.menuItems = menu.data;
          setTimeout(() => {
            if (this.sidebarMenu) {
              new MetisMenu(this.sidebarMenu.nativeElement);
              this._activateMenuDropdown();
            }
          }, 0);
        },
        error: (error: any) => {
          console.error('Error loading menu:', error);
        }
      });
    }

    const desktopMedium = window.matchMedia('(min-width:992px) and (max-width: 1199px)');
    desktopMedium.addEventListener('change', () => {
      this.iconSidebar(desktopMedium);
    });
    this.iconSidebar(desktopMedium);
  }

  ngAfterViewInit(): void {
    if (this.sidebarMenu) {
    new MetisMenu(this.sidebarMenu.nativeElement);
    this._activateMenuDropdown();
    }
  }

  toggleSidebar(e: Event): void {
    this.sidebarToggler.nativeElement.classList.toggle('active');
    this.sidebarToggler.nativeElement.classList.toggle('not-active');
    if (window.matchMedia('(min-width: 992px)').matches) {
      e.preventDefault();
      this.document.body.classList.toggle('sidebar-folded');
    } else if (window.matchMedia('(max-width: 991px)').matches) {
      e.preventDefault();
      this.document.body.classList.toggle('sidebar-open');
    }
  }

  onLogout(e: Event): void {
    e.preventDefault();
    localStorage.removeItem('isLoggedin');
    if (!localStorage.getItem('isLoggedin')) {
      this.auth.logout(this.authkey).subscribe({
        next: () => {
          localStorage.clear();
          sessionStorage.clear();
          // Clear all authentication cookies
          this.cookieService.deleteCookie('token');
          this.cookieService.deleteCookie('username');
          this.cookieService.deleteCookie('type');
          this.cookieService.deleteCookie('iduser');
          this.cookieService.deleteCookie('balance');
          this.cookieService.deleteCookie('plan');
          this.cookieService.deleteCookie('idparent');
          this.cookieService.deleteCookie('idaccount');
          this.cookieService.deleteCookie('profile_image');
          this.router.navigate(['/home']);
        },
        error: () => {
          // Handle error
        }
      });
    }
  }

  toggleSettingsSidebar(e: Event): void {
    e.preventDefault();
    this.document.body.classList.toggle('settings-open');
  }

  operSidebarFolded(): void {
    if (this.document.body.classList.contains('sidebar-folded')) {
      this.document.body.classList.add("open-sidebar-folded");
    }
  }

  closeSidebarFolded(): void {
    if (this.document.body.classList.contains('sidebar-folded')) {
      this.document.body.classList.remove("open-sidebar-folded");
    }
  }

  iconSidebar(mq: MediaQueryList): void {
    if (mq.matches) {
      this.document.body.classList.add('sidebar-folded');
    } else {
      this.document.body.classList.remove('sidebar-folded');
    }
  }

  onSidebarThemeChange(event: Event): void {
    this.document.body.classList.remove('sidebar-light', 'sidebar-dark');
    this.document.body.classList.add((<HTMLInputElement>event.target).value);
    this.document.body.classList.remove('settings-open');
  }

  hasItems(item: MenuItem | SubMenuItem): boolean {
    if (!item.subItems) return false;
    // Only count active subitems
    const activeSubItems = item.subItems.filter((subItem: SubMenuItem) => subItem.isActive !== false);
    return activeSubItems.length > 0;
  }

  private _activateMenuDropdown(): void {
    this.resetMenuItems();
    this.activateMenuItems();
  }

  private resetMenuItems(): void {
    const links = document.getElementsByClassName('nav-link-ref');

    for (let i = 0; i < links.length; i++) {
      const menuItemEl = links[i];
      menuItemEl.classList.remove('mm-active');
      const parentEl = menuItemEl.parentElement;

      if (parentEl) {
          parentEl.classList.remove('mm-active');
          const parent2El = parentEl.parentElement;

          if (parent2El) {
            parent2El.classList.remove('mm-show');
          const parent3El = parent2El.parentElement;

          if (parent3El) {
            parent3El.classList.remove('mm-active');

            if (parent3El.classList.contains('side-nav-item')) {
              const firstAnchor = parent3El.querySelector('.side-nav-link-a-ref');
              if (firstAnchor) {
                firstAnchor.classList.remove('mm-active');
              }
            }

            const parent4El = parent3El.parentElement;
            if (parent4El) {
              parent4El.classList.remove('mm-show');
              const parent5El = parent4El.parentElement;
              if (parent5El) {
                parent5El.classList.remove('mm-active');
              }
            }
          }
      }
    }
    }
  }

  private activateMenuItems(): void {
    const links = document.getElementsByClassName('nav-link-ref');
    let menuItemEl = null;

    for (let i = 0; i < links.length; i++) {
      const link = links[i] as HTMLElement;
      if (window.location.pathname === link.getAttribute('href')) {
        menuItemEl = link;
            break;
        }
    }

    if (menuItemEl) {
        menuItemEl.classList.add('mm-active');
        const parentEl = menuItemEl.parentElement;

        if (parentEl) {
            parentEl.classList.add('mm-active');
            const parent2El = parentEl.parentElement;

            if (parent2El) {
                parent2El.classList.add('mm-show');
            const parent3El = parent2El.parentElement;

            if (parent3El) {
                parent3El.classList.add('mm-active');

                if (parent3El.classList.contains('side-nav-item')) {
                    const firstAnchor = parent3El.querySelector('.side-nav-link-a-ref');
                    if (firstAnchor) {
                        firstAnchor.classList.add('mm-active');
                    }
                }

                const parent4El = parent3El.parentElement;
                if (parent4El) {
                    parent4El.classList.add('mm-show');
                    const parent5El = parent4El.parentElement;
                    if (parent5El) {
                        parent5El.classList.add('mm-active');
                    }
                }
            }
        }
    }
    }
  }
}