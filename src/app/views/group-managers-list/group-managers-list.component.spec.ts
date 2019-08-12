import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { GroupManagersListComponent } from './group-managers-list.component';

describe('GroupManagersListComponent', () => {
  let component: GroupManagersListComponent;
  let fixture: ComponentFixture<GroupManagersListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ GroupManagersListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(GroupManagersListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
