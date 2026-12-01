export interface Media {
  logo?: string
  logoSource?: string
  logoLicense?: string
  screenshot?: string
  screenshotSource?: string
  screenshotLicense?: string
  screenshotLabel?: string
}

// Quellen führen zur Dateibeschreibung oder zur primären Markenrichtlinie.
export const distroMedia: Record<string, Media> = {
  "ubuntu": {
    "logo": "/media/logos/ubuntu.svg",
    "logoSource": "https://commons.wikimedia.org/wiki/File:Ubuntu-logo-no-wordmark-2022.svg",
    "logoLicense": "Canonical Ltd. · GPLv3 · Marke zur visuellen Identifikation",
    "screenshot": "/media/screens/ubuntu.webp",
    "screenshotSource": "https://commons.wikimedia.org/wiki/File:Ubuntu_24.04_LTS_default_desktop_-_English.png",
    "screenshotLicense": "Canonical Inc · GPL · WebP, ggf. verkleinert",
    "screenshotLabel": "Ubuntu 24.04 LTS · GNOME"
  },
  "linux-mint": {
    "logo": "/media/logos/linux-mint.svg",
    "logoSource": "https://commons.wikimedia.org/wiki/File:New_Linux_Mint_logo.svg",
    "logoLicense": "Clement Lefebvre · gemeinfrei laut Dateiquelle · Marke zur visuellen Identifikation",
    "screenshot": "/media/screens/linux-mint.webp",
    "screenshotSource": "https://commons.wikimedia.org/wiki/File:LinuxMint22-Wilma-English.png",
    "screenshotLicense": "User:Mipinggrey · GPL · Marke zur visuellen Identifikation · WebP, ggf. verkleinert",
    "screenshotLabel": "Linux Mint 22 · Cinnamon"
  },
  "debian": {
    "logo": "/media/logos/debian.svg",
    "logoSource": "https://commons.wikimedia.org/wiki/File:Debian-OpenLogo.svg",
    "logoLicense": "Debian · CC BY-SA 3.0 · Marke zur visuellen Identifikation",
    "screenshot": "/media/screens/debian.webp",
    "screenshotSource": "https://commons.wikimedia.org/wiki/File:Debian_13_%28Trixie%29_screenshot_-_using_GNOME_desktop.png",
    "screenshotLicense": "The Debian Project · GPL · WebP, ggf. verkleinert",
    "screenshotLabel": "Debian 13 · GNOME"
  },
  "arch-linux": {
    "logo": "/media/logos/arch-linux.svg",
    "logoSource": "https://commons.wikimedia.org/wiki/File:Arch_Linux_logo_with_light_text.svg",
    "logoLicense": "Judd Vinet, Aaron Griffin and Levente Polyák · gemeinfrei laut Dateiquelle",
    "screenshot": "/media/screens/arch-linux.webp",
    "screenshotSource": "https://commons.wikimedia.org/wiki/File:Arch_Linux_screenshot%2C_12.06.2024.png",
    "screenshotLicense": "Arch Linux developers · GPL · Marke zur visuellen Identifikation · WebP, ggf. verkleinert",
    "screenshotLabel": "Arch Linux · Beispielkonfiguration"
  },
  "fedora": {
    "logo": "/media/logos/fedora.svg",
    "logoSource": "https://commons.wikimedia.org/wiki/File:Fedora_icon_%282021%29.svg",
    "logoLicense": "™/®Red Hat, Inc. · gemeinfrei laut Dateiquelle · Marke zur visuellen Identifikation",
    "screenshot": "/media/screens/fedora.webp",
    "screenshotSource": "https://commons.wikimedia.org/wiki/File:Fedora_44_Workstation.png",
    "screenshotLicense": "The Fedora Project · GPL · WebP, ggf. verkleinert",
    "screenshotLabel": "Fedora 44 Workstation · GNOME"
  },
  "cachyos": {
    "logo": "/media/logos/cachyos.svg",
    "logoSource": "https://commons.wikimedia.org/wiki/File:CachyOS_Logo.svg",
    "logoLicense": "ptr1337 · GPL",
    "screenshot": "/media/screens/cachyos.webp",
    "screenshotSource": "https://commons.wikimedia.org/wiki/File:CachyOS_2024.03.16_KDE_welcome_-_English.png",
    "screenshotLicense": "CachyOS Team · GPL · WebP, ggf. verkleinert",
    "screenshotLabel": "CachyOS · KDE Plasma"
  },
  "garuda-linux": {
    "logo": "/media/logos/garuda-linux.svg",
    "logoSource": "https://commons.wikimedia.org/wiki/File:Garuda-purple.svg",
    "logoLicense": "Nokibur · CC BY-SA 4.0",
    "screenshot": "/media/screens/garuda-linux.webp",
    "screenshotSource": "https://commons.wikimedia.org/wiki/File:Garuda_Linux_Dr460nized%2C_Bird_of_Prey.png",
    "screenshotLicense": "Garuda Linux Team · GPLv3 · WebP, ggf. verkleinert",
    "screenshotLabel": "Garuda Linux · Dr460nized"
  },
  "endeavouros": {
    "logo": "/media/logos/endeavouros.svg",
    "logoSource": "https://commons.wikimedia.org/wiki/File:EndeavourOS_Logo.svg",
    "logoLicense": "EndeavourOS Team · GPLv3",
    "screenshot": "/media/screens/endeavouros.webp",
    "screenshotSource": "https://commons.wikimedia.org/wiki/File:EndeavourOS_Titan_2026.03.06.png",
    "screenshotLicense": "Bryan Poerwoatmodjo, Fernando Omiechuk Frozi, Johannes Kamprad, Manuel, et al · GPL · WebP, ggf. verkleinert",
    "screenshotLabel": "EndeavourOS Titan · Desktop"
  },
  "manjaro": {
    "logo": "/media/logos/manjaro.svg",
    "logoSource": "https://commons.wikimedia.org/wiki/File:Manjaro-logo.svg",
    "logoLicense": "Manjaro developers · gemeinfrei laut Dateiquelle",
    "screenshot": "/media/screens/manjaro.webp",
    "screenshotSource": "https://commons.wikimedia.org/wiki/File:Manjaro_Linux_24.0_KDE_Plasma_Desktop_English.png",
    "screenshotLicense": "NotRepubilcTV · GPL · WebP, ggf. verkleinert",
    "screenshotLabel": "Manjaro 24 · KDE Plasma"
  },
  "pop-os": {
    "logo": "/media/logos/pop-os.webp",
    "logoSource": "https://commons.wikimedia.org/wiki/File:Pop%21_OS_Icon.svg",
    "logoLicense": "system76 · gemeinfrei laut Dateiquelle · Marke zur visuellen Identifikation",
    "screenshot": "/media/screens/pop-os.webp",
    "screenshotSource": "https://commons.wikimedia.org/wiki/File:Pop%21_OS_24.04_LTS_default_desktop_-_English.png",
    "screenshotLicense": "System76 · GPLv3 · WebP, ggf. verkleinert",
    "screenshotLabel": "Pop!_OS 24.04 LTS · COSMIC"
  },
  "opensuse-tumbleweed": {
    "logo": "/media/logos/opensuse-tumbleweed.svg",
    "logoSource": "https://commons.wikimedia.org/wiki/File:OpenSUSE_Tumbleweed_green_logo.svg",
    "logoLicense": "Richard Brown, Zvezdana Marjanovic · CC BY-SA 3.0",
    "screenshot": "/media/screens/opensuse-tumbleweed.webp",
    "screenshotSource": "https://commons.wikimedia.org/wiki/File:KDE_Plasma_6_screenshot_%28openSUSE_dark_mode%29.png",
    "screenshotLicense": "Software: KDE Project and openSUSE Screenshot: VulcanSphere · GPL · WebP, ggf. verkleinert",
    "screenshotLabel": "openSUSE Tumbleweed · Plasma 6"
  },
  "opensuse-leap": {
    "logo": "/media/logos/opensuse-leap.svg",
    "logoSource": "https://commons.wikimedia.org/wiki/File:OpenSUSE_Leap_green_logo.svg",
    "logoLicense": "Richard Brown, Zvezdana Marjanovic · CC BY-SA 3.0",
    "screenshot": "/media/screens/opensuse-leap.webp",
    "screenshotSource": "https://commons.wikimedia.org/wiki/File:OpenSUSE_Leap_16.0_screenshot.webp",
    "screenshotLicense": "Software: openSUSE and KDE developers Wallpaper: openSUSE Screenshot: DistroWatch, uploaded by VulcanSphere · GPL · WebP, ggf. verkleinert",
    "screenshotLabel": "openSUSE Leap 16.0 · Desktop"
  },
  "zorin-os": {
    "logo": "/media/logos/zorin-os.svg",
    "logoSource": "https://commons.wikimedia.org/wiki/File:Zorin_Logomark.svg",
    "logoLicense": "ArtyomZorin · CC BY-SA 4.0 · Marke zur visuellen Identifikation",
    "screenshot": "/media/screens/zorin-os.webp",
    "screenshotSource": "https://commons.wikimedia.org/wiki/File:Zorin-18-Desktop_Installed.png",
    "screenshotLicense": "Zorin OS devs · GPL · Marke zur visuellen Identifikation · WebP, ggf. verkleinert",
    "screenshotLabel": "Zorin OS 18 · Zorin Desktop"
  },
  "elementary-os": {
    "logo": "/media/logos/elementary-os.svg",
    "logoSource": "https://commons.wikimedia.org/wiki/File:Elementary_OS_logo.svg",
    "logoLicense": "elementary, Inc. · gemeinfrei laut Dateiquelle · Marke zur visuellen Identifikation",
    "screenshot": "/media/screens/elementary-os.webp",
    "screenshotSource": "https://commons.wikimedia.org/wiki/File:ElementaryOS8.0-Desktop.png",
    "screenshotLicense": "elementary.io · GPLv3 · WebP, ggf. verkleinert",
    "screenshotLabel": "elementary OS 8.0 · Pantheon"
  },
  "mx-linux": {
    "logo": "/media/logos/mx-linux.svg",
    "logoSource": "https://commons.wikimedia.org/wiki/File:MX_LINUX_Logo.svg",
    "logoLicense": "MX LINUX Forum / Freja (MX LINUX Forum member) · GPLv3",
    "screenshot": "/media/screens/mx-linux.webp",
    "screenshotSource": "https://commons.wikimedia.org/wiki/File:MX25_screenshot_23_September_2025.png",
    "screenshotLicense": "FullScale4Me · CC BY 4.0 · WebP, ggf. verkleinert",
    "screenshotLabel": "MX Linux 25 · Xfce"
  },
  "kali-linux": {
    "logo": "/media/logos/kali-linux.svg",
    "logoSource": "https://commons.wikimedia.org/wiki/File:Kali-dragon-icon.svg",
    "logoLicense": "Abiss21 · CC BY-SA 4.0",
    "screenshot": "/media/screens/kali-linux.webp",
    "screenshotSource": "https://commons.wikimedia.org/wiki/File:Kali-screenshot-20221021.png",
    "screenshotLicense": "Barnacl437 · CC0 · WebP, ggf. verkleinert",
    "screenshotLabel": "Kali Linux · Desktop, 2022"
  },
  "parrot-os": {
    "logo": "/media/logos/parrot-os.webp",
    "logoSource": "https://commons.wikimedia.org/wiki/File:Parrot_OS_logo%2C_2023.svg",
    "logoLicense": "Manuel Hernandez · GPL · Marke zur visuellen Identifikation",
    "screenshot": "/media/screens/parrot-os.webp",
    "screenshotSource": "https://commons.wikimedia.org/wiki/File:Parrot_OS_Desktop.png",
    "screenshotLicense": "The Parrot Project Team · GPL · WebP, ggf. verkleinert",
    "screenshotLabel": "Parrot OS · Desktop"
  },
  "blackarch": {
    "screenshot": "/media/screens/blackarch.webp",
    "screenshotSource": "https://commons.wikimedia.org/wiki/File:BlackArch_Linux_2020.12.01_screenshot.png",
    "screenshotLicense": "BlackArch developers · GPL · WebP, ggf. verkleinert",
    "screenshotLabel": "BlackArch 2020.12.01 · Desktop",
    "logoSource": "https://github.com/BlackArch/blackarch-artwork/tree/master/logo",
    "logoLicense": "BlackArch Linux Artwork · Weitergabe der Bildmarke ungeklärt"
  },
  "gentoo": {
    "logo": "/media/logos/gentoo.svg",
    "logoSource": "https://commons.wikimedia.org/wiki/File:Gentoo_Linux_logo_matte.svg",
    "logoLicense": "Lennart Andre Rolland · CC BY-SA 2.5 · Marke zur visuellen Identifikation",
    "screenshot": "/media/screens/gentoo.webp",
    "screenshotSource": "https://commons.wikimedia.org/wiki/File:Gentoo_Live_GUI_USB_running_KDE.png",
    "screenshotLicense": "Gentoo and KDE Developers · CC BY-SA 3.0 · Marke zur visuellen Identifikation · WebP, ggf. verkleinert",
    "screenshotLabel": "Gentoo Live USB · KDE Plasma"
  },
  "void-linux": {
    "logo": "/media/logos/void-linux.svg",
    "logoSource": "https://commons.wikimedia.org/wiki/File:Void_Linux_logo.svg",
    "logoLicense": "Juan RP (xtraeme) · gemeinfrei laut Dateiquelle",
    "screenshot": "/media/screens/void-linux.webp",
    "screenshotSource": "https://commons.wikimedia.org/wiki/File:Void_Linux_20230628_default_desktop_-_English.png",
    "screenshotLicense": "The Void Linux Community · GPL · WebP, ggf. verkleinert",
    "screenshotLabel": "Void Linux · Xfce, 2023"
  },
  "nixos": {
    "logo": "/media/logos/nixos.svg",
    "logoSource": "https://commons.wikimedia.org/wiki/File:NixOS_logo.svg",
    "logoLicense": "Tim Cuthbertson · CC BY 4.0",
    "screenshot": "/media/screens/nixos.webp",
    "screenshotSource": "https://commons.wikimedia.org/wiki/File:Nixos-installer.png",
    "screenshotLicense": "NixOS Foundation · GPL · WebP, ggf. verkleinert",
    "screenshotLabel": "NixOS · grafischer Installer"
  },
  "alpine-linux": {
    "logo": "/media/logos/alpine-linux.webp",
    "logoSource": "https://commons.wikimedia.org/wiki/File:New_Logo_Alpine_Linux.svg",
    "logoLicense": "GatoVerde95 · CC0",
    "screenshot": "/media/screens/alpine-linux.webp",
    "screenshotSource": "https://commons.wikimedia.org/wiki/File:Alpine_Linux_Xfce_-_English.png",
    "screenshotLicense": "Alpine Linux development team · GPL · WebP, ggf. verkleinert",
    "screenshotLabel": "Alpine Linux · Beispielkonfiguration mit Xfce"
  },
  "slackware": {
    "logo": "/media/logos/slackware.svg",
    "logoSource": "https://commons.wikimedia.org/wiki/File:Slackware-mascot.svg",
    "logoLicense": "Copyrighted free use",
    "screenshot": "/media/screens/slackware.webp",
    "screenshotSource": "https://commons.wikimedia.org/wiki/File:Slackware_15.0_screenshot.png",
    "screenshotLicense": "Software: The Slackware Linux Project Screenshot: VulcanSphere · GPL · WebP, ggf. verkleinert",
    "screenshotLabel": "Slackware 15.0 · Desktop"
  },
  "solus": {
    "logo": "/media/logos/solus.svg",
    "logoSource": "https://commons.wikimedia.org/wiki/File:Solus.svg",
    "logoLicense": "Solus Project · CC BY-SA 4.0",
    "screenshot": "/media/screens/solus.webp",
    "screenshotSource": "https://commons.wikimedia.org/wiki/File:Solus_Budgie_4.3.jpg",
    "screenshotLicense": "GetSolus · GPL · WebP, ggf. verkleinert",
    "screenshotLabel": "Solus 4.3 · Budgie"
  },
  "nobara": {
    "logo": "/media/logos/nobara.webp",
    "logoSource": "https://commons.wikimedia.org/wiki/File:Nobara_logotype.png",
    "logoLicense": "Nobara Project · CC BY-SA 4.0",
    "screenshot": "/media/screens/nobara.webp",
    "screenshotSource": "https://commons.wikimedia.org/wiki/File:Desktop_Nobara.png",
    "screenshotLicense": "Nobara Project · GPL · Marke zur visuellen Identifikation · WebP, ggf. verkleinert",
    "screenshotLabel": "Nobara · Desktop"
  },
  "bazzite": {
    "logo": "/media/logos/bazzite.webp",
    "logoSource": "https://commons.wikimedia.org/wiki/File:Bazzite_logo_with_light_text.svg",
    "logoLicense": "Universal Blue · Apache License 2.0",
    "screenshot": "/media/screens/bazzite.webp",
    "screenshotSource": "https://commons.wikimedia.org/wiki/File:Bazzite_42_GNOME_default_desktop_-_English.png",
    "screenshotLicense": "The Bazzite Team · GPL · WebP, ggf. verkleinert",
    "screenshotLabel": "Bazzite 42 · GNOME"
  },
  "steamos": {
    "logo": "/media/logos/steamos.webp",
    "logoSource": "https://commons.wikimedia.org/wiki/File:SteamOS_wordmark.svg",
    "logoLicense": "'''[[ CanonNi ]]''' ( talk • contribs ) · gemeinfrei laut Dateiquelle · Marke zur visuellen Identifikation",
    "screenshot": "/media/screens/steamos.webp",
    "screenshotSource": "https://commons.wikimedia.org/wiki/File:KDE_Plasma_5.23_on_Steam_Deck_Desktop_screenshot.png",
    "screenshotLicense": "ruvkr · CC BY-SA 4.0 · WebP, ggf. verkleinert",
    "screenshotLabel": "Steam Deck · Desktopmodus mit KDE Plasma"
  },
  "kde-neon": {
    "logo": "/media/logos/kde-neon.webp",
    "logoSource": "https://commons.wikimedia.org/wiki/File:Neon-logo.svg",
    "logoLicense": "KDE neon · CC BY-SA 4.0",
    "screenshot": "/media/screens/kde-neon.webp",
    "screenshotSource": "https://commons.wikimedia.org/wiki/File:KDE_neon_6_Breeze_Desktop_English.png",
    "screenshotLicense": "KDE · GPL · WebP, ggf. verkleinert",
    "screenshotLabel": "KDE neon · Plasma 6"
  },
  "ubuntu-studio": {
    "logo": "/media/logos/ubuntu-studio.webp",
    "logoSource": "https://commons.wikimedia.org/wiki/File:Ubuntustudio_v3_logo_only.svg",
    "logoLicense": "Ubuntu Studio Team · gemeinfrei laut Dateiquelle · Marke zur visuellen Identifikation",
    "screenshot": "/media/screens/ubuntu-studio.webp",
    "screenshotSource": "https://commons.wikimedia.org/wiki/File:Ubuntu_Studio_25.04.png",
    "screenshotLicense": "GKCMXLL · GPL · WebP, ggf. verkleinert",
    "screenshotLabel": "Ubuntu Studio 25.04 · KDE Plasma"
  },
  "kubuntu": {
    "logo": "/media/logos/kubuntu.webp",
    "logoSource": "https://commons.wikimedia.org/wiki/File:Kubuntu_2024_Logo.svg",
    "logoLicense": "Fabio Maricato · CC0 · Marke zur visuellen Identifikation",
    "screenshot": "/media/screens/kubuntu.webp",
    "screenshotSource": "https://commons.wikimedia.org/wiki/File:Kubuntu_26.04_LTS_default_desktop_-_English.png",
    "screenshotLicense": "Kubuntu devs · GPL · WebP, ggf. verkleinert",
    "screenshotLabel": "Kubuntu 26.04 LTS · KDE Plasma"
  },
  "xubuntu": {
    "logo": "/media/logos/xubuntu.webp",
    "logoSource": "https://commons.wikimedia.org/wiki/File:Xubuntu_logo.svg",
    "logoLicense": "Canonical · CC BY-SA 2.0",
    "screenshot": "/media/screens/xubuntu.webp",
    "screenshotSource": "https://commons.wikimedia.org/wiki/File:Xubuntu_26.04_LTS_default_desktop_-_English.png",
    "screenshotLicense": "The Xubuntu Team · GPL · WebP, ggf. verkleinert",
    "screenshotLabel": "Xubuntu 26.04 LTS · Xfce"
  },
  "lubuntu": {
    "logo": "/media/logos/lubuntu.webp",
    "logoSource": "https://commons.wikimedia.org/wiki/File:Lubuntu_logo_only.svg",
    "logoLicense": "Lubuntu.png : Lubuntu team Lubuntu.svg : Alex at kms ( talk ) derivative work: Timothy G. from CA ( talk ) · gemeinfrei laut Dateiquelle · Marke zur visuellen Identifikation",
    "screenshot": "/media/screens/lubuntu.webp",
    "screenshotSource": "https://commons.wikimedia.org/wiki/File:Lubuntu_26.04_LTS_default_desktop_-_English.jpg",
    "screenshotLicense": "Lubuntu Team · GPL · WebP, ggf. verkleinert",
    "screenshotLabel": "Lubuntu 26.04 LTS · LXQt"
  },
  "ubuntu-mate": {
    "logo": "/media/logos/ubuntu-mate.webp",
    "logoSource": "https://commons.wikimedia.org/wiki/File:Ubuntu_MATE_rondel_logo.svg",
    "logoLicense": "Sam Hewitt · CC BY-SA 4.0",
    "screenshot": "/media/screens/ubuntu-mate.webp",
    "screenshotSource": "https://commons.wikimedia.org/wiki/File:Ubuntu_MATE_25.10_default_desktop_-_English.png",
    "screenshotLicense": "The Ubuntu MATE Team · GPL · WebP, ggf. verkleinert",
    "screenshotLabel": "Ubuntu MATE 25.10 · MATE"
  },
  "ubuntu-budgie": {
    "logo": "/media/logos/ubuntu-budgie.webp",
    "logoSource": "https://commons.wikimedia.org/wiki/File:Ubuntu_Budgie_No_Wordmark.svg",
    "logoLicense": "Bag of Anything · CC BY-SA 4.0",
    "screenshot": "/media/screens/ubuntu-budgie.webp",
    "screenshotSource": "https://commons.wikimedia.org/wiki/File:Ubuntu_Budgie_26.04_LTS_default_desktop_-_English.png",
    "screenshotLicense": "Ubuntu Budgie Team · GPL · WebP, ggf. verkleinert",
    "screenshotLabel": "Ubuntu Budgie 26.04 LTS · Budgie"
  },
  "antix": {
    "logoSource": "https://commons.wikimedia.org/wiki/File:AntiX_logo.png",
    "logoLicense": "antiX Linux Developers · gemeinfrei laut Dateiquelle · WebP",
    "screenshot": "/media/screens/antix.webp",
    "screenshotSource": "https://commons.wikimedia.org/wiki/File:07_Multitasking_Demo.jpg",
    "screenshotLicense": "antiX developers · GPL · WebP, ggf. verkleinert",
    "screenshotLabel": "antiX · Beispiel-Desktop mit Anwendungen",
    "logo": "/media/logos/antix.webp"
  },
  "puppy-linux": {
    "logo": "/media/logos/puppy-linux.webp",
    "logoSource": "https://commons.wikimedia.org/wiki/File:Banner_logo_Puppy.png",
    "logoLicense": "Rastapax and AFGS · GPL",
    "screenshot": "/media/screens/puppy-linux.webp",
    "screenshotSource": "https://commons.wikimedia.org/wiki/File:Puppy_Linux_Xenialpup_7.5_CE.jpg",
    "screenshotLicense": "Philip Broughton and the Puppy Linux team · CC BY-SA 4.0 · WebP, ggf. verkleinert",
    "screenshotLabel": "Puppy Linux · Xenialpup 7.5 CE"
  },
  "tiny-core-linux": {
    "logo": "/media/logos/tiny-core-linux.webp",
    "logoSource": "https://commons.wikimedia.org/wiki/File:Tcl_logo.png",
    "logoLicense": "The original uploader was Nickispeaki at English Wikipedia . · CC BY-SA 3.0",
    "screenshot": "/media/screens/tiny-core-linux.webp",
    "screenshotSource": "https://commons.wikimedia.org/wiki/File:Tiny_Core_Linux_7.1_screenshot.png",
    "screenshotLicense": "Tiny Core Linux developers · GPL · WebP, ggf. verkleinert",
    "screenshotLabel": "Tiny Core Linux 7.1 · FLWM"
  },
  "linux-lite": {
    "logo": "/media/logos/linux-lite.webp",
    "logoSource": "https://commons.wikimedia.org/wiki/File:Linux_Lite_Simple_Fast_Free_logo.png",
    "logoLicense": "Valtamnz · CC BY-SA 4.0",
    "screenshot": "/media/screens/linux-lite.webp",
    "screenshotSource": "https://commons.wikimedia.org/wiki/File:Linux_Lite_desktop-ll64.png",
    "screenshotLicense": "Jerry Bezencon and team · GPL · WebP, ggf. verkleinert",
    "screenshotLabel": "Linux Lite · Xfce"
  },
  "tails": {
    "logo": "/media/logos/tails.webp",
    "logoSource": "https://commons.wikimedia.org/wiki/File:Tails-logo-flat-inverted.svg",
    "logoLicense": "tchou · CC BY 4.0",
    "screenshot": "/media/screens/tails.webp",
    "screenshotSource": "https://commons.wikimedia.org/wiki/File:Tails_7.1_Screenshot_2025-10.png",
    "screenshotLicense": "OS: The Tails Project Tor Browser: Tor Project, Inc. Screenshot: Sora Célestinia · GPL · WebP, ggf. verkleinert",
    "screenshotLabel": "Tails 7.1 · GNOME"
  },
  "qubes-os": {
    "logo": "/media/logos/qubes-os.webp",
    "logoSource": "https://commons.wikimedia.org/wiki/File:Qubes_OS_Logo.svg",
    "logoLicense": "Qubes OS · GPL",
    "screenshot": "/media/screens/qubes-os.webp",
    "screenshotSource": "https://commons.wikimedia.org/wiki/File:Qubes_OS_ws_4-1-2.png",
    "screenshotLicense": "The Qubes OS Project, Invisible Things Labs, Joanna Rutkowska · GPL · WebP, ggf. verkleinert",
    "screenshotLabel": "Qubes OS 4.1.2 · Desktop"
  },
  "rocky-linux": {
    "logo": "/media/logos/rocky-linux.webp",
    "logoSource": "https://commons.wikimedia.org/wiki/File:Rocky_Linux_wordmark.svg",
    "logoLicense": "Josh Urbain and Hayden Young · BSD · Marke zur visuellen Identifikation",
    "screenshot": "/media/screens/rocky-linux.webp",
    "screenshotSource": "https://commons.wikimedia.org/wiki/File:Rocky_Linux_10_Workstation.png",
    "screenshotLicense": "OS: Rocky Enterprise Software Foundation, Screenshot: ZalnaRs · GPL · WebP, ggf. verkleinert",
    "screenshotLabel": "Rocky Linux 10 · Workstation"
  },
  "almalinux": {
    "logo": "/media/logos/almalinux.svg",
    "logoSource": "https://commons.wikimedia.org/wiki/File:Logo_of_AlmaLinux.svg",
    "logoLicense": "Unknown author Unknown author · gemeinfrei laut Dateiquelle",
    "screenshot": "/media/screens/almalinux.webp",
    "screenshotSource": "https://commons.wikimedia.org/wiki/File:AlmaLinux_10.0_desktop_with_GNOME_47.png",
    "screenshotLicense": "OS: AlmaLinux OS Foundation, Screenshot: Paowee · GPL · WebP, ggf. verkleinert",
    "screenshotLabel": "AlmaLinux 10 · GNOME 47"
  },
  "rhel": {
    "screenshot": "/media/screens/rhel.webp",
    "screenshotSource": "https://commons.wikimedia.org/wiki/File:RHEL_10.0_showing_GNOME_47%2C_12.22.2024.png",
    "screenshotLicense": "OS: Red Hat, Screenshot: Paowee · GPL · WebP, ggf. verkleinert",
    "screenshotLabel": "RHEL 10 · GNOME 47, Vorabversion",
    "logoSource": "https://www.redhat.com/en/about/trademark-guidelines-and-policies",
    "logoLicense": "Red Hat · separate schriftliche Genehmigung für die Wort-/Bildmarke erforderlich"
  },
  "oracle-linux": {
    "logo": "/media/logos/oracle-linux.webp",
    "logoSource": "https://commons.wikimedia.org/wiki/File:Oracle_linux_logo.svg",
    "logoLicense": "Oracle Corporation · gemeinfrei laut Dateiquelle · Marke zur visuellen Identifikation",
    "screenshot": "/media/screens/oracle-linux.webp",
    "screenshotSource": "https://commons.wikimedia.org/wiki/File:Oracle_Linux_9_screenshot.png",
    "screenshotLicense": "Paowee · GPL · WebP, ggf. verkleinert",
    "screenshotLabel": "Oracle Linux 9 · Desktop"
  },
  "deepin": {
    "logo": "/media/logos/deepin.webp",
    "logoSource": "https://commons.wikimedia.org/wiki/File:Deepin_logo.svg",
    "logoLicense": "Car from deepinenespanol.org and Wuhan Deepin Technology Co.,Ltd. · GPLv3 · Marke zur visuellen Identifikation",
    "screenshot": "/media/screens/deepin.webp",
    "screenshotSource": "https://commons.wikimedia.org/wiki/File:Deepin_23.webp",
    "screenshotLicense": "Deepin Co. · GPL · WebP, ggf. verkleinert",
    "screenshotLabel": "deepin 23 · Deepin Desktop Environment"
  },
  "artix-linux": {
    "logo": "/media/logos/artix-linux.webp",
    "logoSource": "https://commons.wikimedia.org/wiki/File:ArtixLogo.svg",
    "logoLicense": "Unknown author Unknown author · gemeinfrei laut Dateiquelle · Marke zur visuellen Identifikation",
    "screenshot": "/media/screens/artix-linux.webp",
    "screenshotSource": "https://commons.wikimedia.org/wiki/File:Artix_Linux_screenshot_2024.12.07.png",
    "screenshotLicense": "Artix Linux developers · GPL · Marke zur visuellen Identifikation · WebP, ggf. verkleinert",
    "screenshotLabel": "Artix Linux · Desktop, 2024"
  },
  "arcolinux": {
    "logo": "/media/logos/arcolinux.webp",
    "logoSource": "https://commons.wikimedia.org/wiki/File:Arcolinux.svg",
    "logoLicense": "Erikdubois · CC BY-SA 4.0",
    "screenshot": "/media/screens/arcolinux.webp",
    "screenshotSource": "https://commons.wikimedia.org/wiki/File:ArcoLinux_24.10.02_Pro_default_desktop_-_English.png",
    "screenshotLicense": "ArcoLinux Developers · GPL · WebP, ggf. verkleinert",
    "screenshotLabel": "ArcoLinux 24.10.02 Pro · Xfce"
  },
  "bodhi-linux": {
    "logo": "/media/logos/bodhi-linux.webp",
    "logoSource": "https://commons.wikimedia.org/wiki/File:Bodhi_Linux_Logo.png",
    "logoLicense": "Bodhi Linux · CC BY-SA 4.0",
    "screenshot": "/media/screens/bodhi-linux.webp",
    "screenshotSource": "https://commons.wikimedia.org/wiki/File:Bodhi_Linux_7.0.0_Standard_default_desktop_-_English.png",
    "screenshotLicense": "Bodhi Linux Team · GPL · WebP, ggf. verkleinert",
    "screenshotLabel": "Bodhi Linux 7.0 · Moksha"
  },
  "raspberry-pi-os": {
    "screenshot": "/media/screens/raspberry-pi-os.webp",
    "screenshotSource": "https://commons.wikimedia.org/wiki/File:Raspberry_Pi_OS_13_screenshot.png",
    "screenshotLicense": "Raspberry Pi Holdings · GPL · WebP, ggf. verkleinert",
    "screenshotLabel": "Raspberry Pi OS 13 · Desktop",
    "logoSource": "https://www.raspberrypi.com/trademark-rules/",
    "logoLicense": "Raspberry Pi is a trademark of Raspberry Pi Ltd · siehe Markenrichtlinie"
  },
  "opensuse-aeon": {
    "logo": "/media/logos/opensuse-aeon.webp",
    "logoSource": "https://news.opensuse.org/2024/07/28/rc-image-released/",
    "logoLicense": "Aeon Desktop · Richard Brown / openSUSE News · CC BY-SA 3.0 · Ausschnitt als WebP",
    "screenshot": "/media/screens/opensuse-aeon.webp",
    "screenshotSource": "https://news.opensuse.org/2024/05/28/aeon-desktop-brings-new-features-in-rctwo-release/",
    "screenshotLicense": "Douglas DeMaio / openSUSE News · CC BY-SA 3.0 · WebP",
    "screenshotLabel": "Aeon Desktop RC2 · GNOME"
  }
}

export const desktopMedia: Record<string, Media> = {
  "kde-plasma": {
    "screenshot": "/media/screens/desktop-kde-plasma.webp",
    "screenshotSource": "https://commons.wikimedia.org/wiki/File:KDE_Plasma_6.4.5_Dark.png",
    "screenshotLicense": "Software: KDE Plasma Screenshot: Michio.kawaii · GPL · WebP, ggf. verkleinert",
    "screenshotLabel": "KDE Plasma 6.4.5 · Breeze Dark"
  },
  "gnome": {
    "screenshot": "/media/screens/desktop-gnome.webp",
    "screenshotSource": "https://commons.wikimedia.org/wiki/File:GNOME_48.0_on_GNOME_OS.png",
    "screenshotLicense": "Wiktorpyk · CC BY-SA 4.0 · WebP, ggf. verkleinert",
    "screenshotLabel": "GNOME 48 · GNOME OS"
  },
  "xfce": {
    "screenshot": "/media/screens/desktop-xfce.webp",
    "screenshotSource": "https://commons.wikimedia.org/wiki/File:XFCE_4.20.png",
    "screenshotLicense": "Unknown author Unknown author · GPL · WebP, ggf. verkleinert",
    "screenshotLabel": "Xfce 4.20"
  },
  "cinnamon": {
    "screenshot": "/media/screens/desktop-cinnamon.webp",
    "screenshotSource": "https://commons.wikimedia.org/wiki/File:LinuxMint22-Wilma-English-CustomDesktop.png",
    "screenshotLicense": "Linux Mint Devs · GPL · WebP, ggf. verkleinert",
    "screenshotLabel": "Cinnamon · Linux Mint 22"
  },
  "mate": {
    "screenshot": "/media/screens/desktop-mate.webp",
    "screenshotSource": "https://commons.wikimedia.org/wiki/File:Mate-desktop-1.26.en.png",
    "screenshotLicense": "the MATE developers · GPL · WebP, ggf. verkleinert",
    "screenshotLabel": "MATE 1.26"
  },
  "lxqt": {
    "screenshot": "/media/screens/desktop-lxqt.webp",
    "screenshotSource": "https://commons.wikimedia.org/wiki/File:LXQt_2.0.0_Ambiance_screenshot.png",
    "screenshotLicense": "LXQt developers · CC BY-SA 3.0 · WebP, ggf. verkleinert",
    "screenshotLabel": "LXQt 2.0.0 · Ambiance"
  },
  "budgie": {
    "screenshot": "/media/screens/ubuntu-budgie.webp",
    "screenshotSource": "https://commons.wikimedia.org/wiki/File:Ubuntu_Budgie_26.04_LTS_default_desktop_-_English.png",
    "screenshotLicense": "Ubuntu Budgie Team · GPL · WebP, ggf. verkleinert",
    "screenshotLabel": "Ubuntu Budgie 26.04 LTS · Budgie"
  },
  "cosmic": {
    "screenshot": "/media/screens/pop-os.webp",
    "screenshotSource": "https://commons.wikimedia.org/wiki/File:Pop%21_OS_24.04_LTS_default_desktop_-_English.png",
    "screenshotLicense": "System76 · GPLv3 · WebP, ggf. verkleinert",
    "screenshotLabel": "Pop!_OS 24.04 LTS · COSMIC"
  },
  "pantheon": {
    "screenshot": "/media/screens/elementary-os.webp",
    "screenshotSource": "https://commons.wikimedia.org/wiki/File:ElementaryOS8.0-Desktop.png",
    "screenshotLicense": "elementary.io · GPLv3 · WebP, ggf. verkleinert",
    "screenshotLabel": "elementary OS 8.0 · Pantheon"
  },
  "hyprland": {
    "screenshot": "/media/screens/desktop-hyprland.webp",
    "screenshotSource": "https://commons.wikimedia.org/wiki/File:Hyprland_screen.png",
    "screenshotLicense": "Worthymelight · CC BY 4.0 · WebP, ggf. verkleinert",
    "screenshotLabel": "Hyprland · Beispielkonfiguration"
  },
  "sway": {
    "screenshot": "/media/screens/desktop-sway.webp",
    "screenshotSource": "https://commons.wikimedia.org/wiki/File:Sway_1.4_Window_Manager.png",
    "screenshotLicense": "Tomskyhaha · CC BY-SA 4.0 · WebP, ggf. verkleinert",
    "screenshotLabel": "Sway 1.4 · Beispielkonfiguration"
  },
  "i3": {
    "screenshot": "/media/screens/desktop-i3.webp",
    "screenshotSource": "https://commons.wikimedia.org/wiki/File:I3_window_manager_screenshot.png",
    "screenshotLicense": "Michael Stapelberg · CC BY-SA 3.0 · WebP, ggf. verkleinert",
    "screenshotLabel": "i3 · Beispielkonfiguration"
  },
  "openbox": {
    "screenshot": "/media/screens/desktop-openbox.webp",
    "screenshotSource": "https://commons.wikimedia.org/wiki/File:2010-04-24-133031_1280x800_scrot.png",
    "screenshotLicense": "Dana Jansens and Mikael Magnusson hold the copyright for Openbox · GPL · WebP, ggf. verkleinert",
    "screenshotLabel": "Openbox · Beispielkonfiguration, 2010"
  },
  "awesomewm": {
    "screenshot": "/media/screens/desktop-awesomewm.webp",
    "screenshotSource": "https://commons.wikimedia.org/wiki/File:Awesome_screenshot.png",
    "screenshotLicense": "The original uploader was Artagnon at English Wikipedia . · GPL · WebP, ggf. verkleinert",
    "screenshotLabel": "AwesomeWM · Beispielkonfiguration"
  }
}
