import { Component, inject, ViewChild, AfterViewInit } from '@angular/core';
import { MatSidenav, MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatListModule } from '@angular/material/list';
import { MatTooltipModule } from '@angular/material/tooltip';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout'; 

@Component({
  selector: 'sidenav-position-example',
  // standalone: true,
  imports: [
    MatSidenavModule,
    MatToolbarModule,
    MatIconModule,
    MatButtonModule,
    MatListModule,
    MatTooltipModule
    //,
    // RouterModule
  ],
  templateUrl: 'sidenav-position-example.html',
  styleUrl: 'sidenav-position-example.css',
})
export class SidenavPositionExample implements AfterViewInit {
  @ViewChild('leftDrawer') leftDrawer!: MatSidenav;
  @ViewChild('rightSidenav') rightSidenav!: MatSidenav;

  private breakpointObserver = inject(BreakpointObserver);
  isLargeScreen = true;
  isManuallyOpened = false; // Add state variable for user preference

  ngAfterViewInit() {
    this.breakpointObserver
      .observe([Breakpoints.Large, Breakpoints.XLarge])
      .subscribe(result => {
        this.isLargeScreen = result.matches;

        // On large screens, set mode to 'side' but only if manually opened
        if (this.isLargeScreen) {
          this.leftDrawer.mode = 'side';
        } else {
          // On small screens, always use 'over' mode
          this.leftDrawer.mode = 'over';
          // Make sure it's closed on small screens if it wasn't already
          this.leftDrawer.close();
        }
      });
  }

  toggleLeftDrawer() {
    this.isManuallyOpened = !this.isManuallyOpened;
    this.leftDrawer.toggle();
  }

  toggleRightSidenav() {
    this.rightSidenav.toggle();
  }
}
