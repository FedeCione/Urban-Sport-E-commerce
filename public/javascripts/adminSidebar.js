/* eslint-disable */
const $sidebar = document.querySelector('.sidebar-admin');
const $arrowIcon = document.querySelector('.fa-angles-left');

function hideSidebar () {
  if(document.querySelector('.sidebar-admin').style.width !== "0px") {
    document.querySelector('.sidebar-admin').style.width = '0px';
    document.querySelector('.adminHeader').style.left = '0px';
    document.querySelector('.adminHeader').style.width = '100%';
    document.querySelector('.admin-content').style.width = '100%';
    document.querySelector('.admin-content').style.marginLeft = '0px';
    document.querySelector('.fa-angles-left').style.transform = 'rotate(180deg)';
  } else {
    document.querySelector('.sidebar-admin').style.width = '315px';
    document.querySelector('.adminHeader').style.left = '315px';
    document.querySelector('.adminHeader').style.width = 'calc(100% - 315px)';
    document.querySelector('.admin-content').style.width = 'initial';
    document.querySelector('.admin-content').style.marginLeft = '315px';
    document.querySelector('.fa-angles-left').style.transform = 'initial';
  }
}
