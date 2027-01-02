# SMC Simulator

Explore an unofficial 3D reconstruction of Santa Monica College’s main campus. The buildings and paths are approximate. Use the [official SMC maps](https://www.smc.edu/about/campuses/) for navigation.

[Play online](https://smc-simulator.vercel.app/) in a browser with WebGL 2. Choose **Play** to start on the Quad or **Travel** to pick a destination.

[Three campus walks](https://smc-simulator.vercel.app/campus-guide.html) · [Project case study](https://jaydenkusuma.com/projects/smc-simulator)

![SMC Simulator on the Santa Monica College Quad](share.jpg)

## Terrain and architecture

The [MSB approach](https://smc-simulator.vercel.app/#msb), open court, stairs and labs share a raised base. The rise of 1.155 game meters is an estimate taken from the modeled incline. Changing `msbRise` requires checking the approach, planting beds and entrances against the new height. The site is not a survey or a LiDAR scan.

The [June 2026 campus aerial](https://www.smc.edu/about/campuses/aerial-images/documents/main/2026-Main-Campus-web.pdf) shows the curved walk by the fig, the rooftop observatory dome, the flat-roofed planetarium drum and the curved seating near Pearl Street. The [MSB floor plans](https://www.smc.edu/about/campuses/documents/251-math-science-map.pdf) and [Yazdani Studio photographs](https://yazdanistudio.com/portfolio/santa-monica-college-math-science-building) informed the massing and interior circulation. The [planetarium](https://www.smc.edu/community/planetarium/directions.php) is on the Pearl Street side in MSB 126.

## Around Cayton

From **Cayton • Courtyard**, look for the blue-framed **Bodega** entrance on the side facing the Organic Learning Garden. **Health Services** faces it across the walkway. The **Bodega Supply Center** entrance is around the corner to the right as you face Bodega. The cafeteria ends at the Fresh counter. The [SMC food pantry](https://www.smc.edu/student-support/health-wellbeing/basic-needs/) and [Student Health Services](https://www.smc.edu/student-support/health-wellbeing/health-services/) pages describe the Cayton locations. Interior details and distances are approximations.

## Running locally

Use Node.js 20 or later. Run `npm ci`, `npm run build`, then `python3 -m http.server 8080 --directory dist`. Open [localhost](http://localhost:8080). Production serves the game, Three.js, fonts and artwork from the same origin. The source HTML also supports direct development with an import map. The SMC Simulator wordmark, icon and screenshots are game artwork. The build includes third-party notices in `licenses.txt`.

## Controls and performance

Touch controls keep the two lower corners clear for movement and jumping, following [Roblox’s guidance on thumb reach](https://create.roblox.com/docs/ui/position-and-size). [Fortnite’s configurable HUD](https://www.fortnite.com/patch-notes/v6-20?lang=en-US) inspired the option to hide or swap the touch controls. Open settings to change camera sensitivity, handedness, time of day and graphics. Quality, sensitivity and handedness are saved in the browser.

Balanced and Performance adjust resolution to frame timing. Performance disables shadows. High increases draw distances and enables additional effects on supported desktops. The game pauses behind menus. Local chat bubbles appear only in your browser.

## Touch controls

Play in portrait or landscape on a phone or tablet. Drag the left stick to walk and push it to the edge to sprint. Swipe the scene to look around, pinch to zoom and tap the yellow arrow to jump. The camera button switches between first-person and third-person views.

Tap the map to search the Campus Directory. The sliders button opens graphics, time of day and local chat. Near the elevator doors at P3, Cayton, Art or SSC, tap **Elevators** or press **E** to choose a floor.

## Keyboard and mouse

Move with WASD or the arrow keys, hold Shift to sprint, press Space to jump, drag to look around and scroll to zoom. Press **F** to toggle first-person view. Press **M** to travel, **Esc** for settings or **Enter** for local chat.

## Controller

For standard gamepads, use the sticks to move and look. Press A to jump, Y to change camera, X at elevators and RT to sprint. View opens Travel and Menu opens settings. Use the D-pad, A and B to navigate menus. Controller support depends on your browser and device.

## Parking and Business

- Start at **17th Street Ramp** and follow the bend past the motorcycle bays to the shared P3 entrance. Turn right at the student sign to climb the inclined aisle. The lower bays straight ahead are marked for faculty.
- **P3 • Ramp Junction** starts near the top of the incline. Turn right toward the roundabout and P4, or left for the Level 2 ramp and the flat Level 1 aisle. At **P3 • Midway Turn**, the incline reaches a cross-aisle. Turn left for parking on the Business side or right for the field side. Follow the flat aisle back to the next incline. This repeats up to Level 5.
- P3 has stairs at all four corners and midway along the Business and field sides. At **P3 • Elevators**, press **E** or click **Elevators** and choose a floor to travel instantly.
- **Business • Rear Entrance** faces P4. Walk through the lobby to reach the front doors. Turn left midway to enter the atrium and climb to **Business • Balcony**.

The [campus map](https://www.smc.edu/about/campuses/documents/SMC-Main-Map4-26C.pdf) and [SMC parking rules](https://admin.smc.edu/administration/police/frequently-asked-questions/parking/Parking-Rules-Regulations.php) informed the approach and head-in parking. Ramp dimensions, deck arrangements, signage and the Business lobby are approximate.

## Campus walks

- Start at **SMC Library**, north of the steps under the white pergola. Climb the steps or take the ramp along the building, then turn right through the glass vestibule. Inside, the stairs lead to the lower computer commons and upper reading gallery. The door facing the Quad is a one-way exit from the basement.
- Select **Moreton Bay Fig** to find the tree between the library and MSB.
- Start at **Humanities & Social Sciences** for the [view along the fountain](https://www.smc.edu/academics/academic-departments/csis/images/mobile-apps-1.jpg). From **HSS • Courtyard**, climb two flights to Level 2, turn left across the bridge and take the switchback stair up to Level 3. The cross-gallery connects both bridges. For the ground-floor restroom, head under the bridge and turn left into the south court.
- From **Microforest**, walk down the yellow-edged steps through the terraces. The motorcycle court connects to the lower level of Parking Structure 3. **Motorcycle Parking** starts you at the bottom.
- **Field Walk** follows the corridor between the Core Performance Center and the field fence. At **Corsair Stadium**, look toward Parking Structure 3 and the opposite end zone for the two scoreboards. Climb the concrete grandstand on the 16th Street side for a view over the track.
- Start at **MSB • Cayton Stair** for the north approach, or **MSB • Central Stair** for the courtyard. The east wing has lab corridors on three floors. On Level 2, its far end leads to the bridge into the Science lab wing. The planetarium has a separate entry.
- Start at **Drescher Hall** and take the stairs along the left wall to the second-floor photography display. The return flight leads to the third floor.
- In the **Art Complex**, take the south covered walk to the red stair. Climb toward the courtyard, turn around on the landing and continue up to the **Art Lecture Hall**. The same upper walkway serves two studios.
- From **Life & Physical Science**, follow the central path to the stairs on the west side. Cross the bridge to the lab wing. The next flight starts on the east side of the bridge.
- At **Cayton Center**, follow either blue stair, turn back at the tiled landing and cross the terrace through the blue-framed doors to the student lounge. The cafeteria is on the ground floor.

## Student Services Center

1. **First floor** — Walk in from the plaza. Welcome and Career Services are on the left beside Admissions. The reception counter sits at the suite door. Across the lobby, the passage beside the elevators leads to a drinking fountain and restrooms. The Center for Students with Disabilities is in room 155. The cashier windows face the plaza outside.
2. **Second floor** — Climb straight toward the back. Follow the glass railing back toward the front to reach Scholars in 221 and the next stair. Counseling and Transfer are in 256 across the hall.
3. **Third floor** — Enter the International Education Center in 332 and use its west glass doors to reach the outdoor terrace. This floor also includes Enrollment and Institutional Research, Student Affairs, Learning Disabilities and Academic Affairs.

The [three-floor diagrams](https://www.smc.edu/student-support/ssc/documents/StudentServicesFloorPlans-3D.pdf) and [SSC room directory](https://www.smc.edu/student-support/ssc/Floor-Plans.php) informed the layout. Where listings differ, the reconstruction follows the current [Career Services location](https://www.smc.edu/student-support/career-services/contact-us/), [Scholars Program office](https://www.smc.edu/student-support/academic-support/counseling/special-support-programs/scholars/) and [IEC location](https://www.smc.edu/admission-aid/apply/international-students/contact-location.php). The terrace and office access shown in the game are for exploration. Check with SMC for actual building access.

Campus buildings, both garages, the pools, Corsair Field and its grandstand, Johan’s Fountain and the palm walk are positioned against OpenStreetMap outlines and recent aerial imagery. Most line up within a few meters. Outlines are simplified in places, and heights are estimates. The surrounding homes use real footprints with invented heights, roofs and colors. The MSB layout is based on [SMC’s three-level floor plan](https://www.smc.edu/about/campuses/documents/251-math-science-map.pdf). The simulator models selected rooms. Furnishings, measurements, HSS room labels and circulation are approximations. The scoreboards show a fixed game state.

## Architectural references

The [2026 campus map](https://www.smc.edu/about/campuses/documents/SMC-Main-Map4-26C.pdf) guides names and relative placement. The [2024 campus photo survey, pp. 104–105 and 110–111](https://admin.smc.edu/administration/planning/documents/master-plans/smc-main-campus-master-plan-2024-update.pdf#page=104) informed the entrances, materials, landscaping and covered walks. The current Art courtyard remains in place. Proposed redevelopment is excluded.

| Area | Photo and layout references |
| --- | --- |
| Drescher, Business and Library | [Drescher exterior](https://www.smc.edu/images/hero-images/_campus-hero-images/drescher-hall-02.jpg), [Business atrium description](https://admin.smc.edu/administration/governance/citizens-bond-oversight-committee/documents/July_16_2002_Facilities_Assessment_Report.pdf#page=37) and [library survey](https://admin.smc.edu/administration/planning/documents/master-plans/R-07-Facilities-Conditions-Assessment-20240611.pdf#page=46) |
| Cayton and Student Services | [Cayton stair and tilework](https://admin.smc.edu/administration/planning/documents/master-plans/smc-main-campus-master-plan-2024-update.pdf#page=105), [SSC entrance](https://catalog.smc.edu/23-24/images/admission-attendance-hero.jpg) and [interior photographs](https://spaces4learning.com/articles/2021/10/01/santa-monica-college.aspx) |
| Art, Theatre, Science and MSB | [Art courtyard](https://admin.smc.edu/administration/planning/documents/master-plans/R-07-Facilities-Conditions-Assessment-20240611.pdf#page=30), [Theatre frontage](https://admin.smc.edu/administration/planning/documents/master-plans/R-07-Facilities-Conditions-Assessment-20240611.pdf#page=50), [Science wings and bridge arrangement](https://admin.smc.edu/administration/planning/documents/master-plans/R-07-Facilities-Conditions-Assessment-20240611.pdf#page=66) and [MSB photographs](https://www.smc.edu/news/in-focus/2025/vol-xi-issue-6/2025-06-06.php) |
| Athletics, Campus Store, IT, Pearl and Pico | [SMC building assessment](https://admin.smc.edu/administration/planning/documents/master-plans/R-07-Facilities-Conditions-Assessment-20240611.pdf) including the gym, modular classrooms, track, storefront, small offices and Pico annexes |

Some survey photographs predate recent renovations. Building heights, window spacing, signage, displays, stair locations and accessible rooms are modeled interpretations. Some buildings have exteriors only. The scene uses locally drawn textures and geometry. Reference photographs and private videos are excluded from the game files.

Map data © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright).
