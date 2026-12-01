#include <iostream>
#include <vector>
#include <string>
#include <algorithm>

using namespace std;

struct CampusEvent {
    int id;
    string title;
    string category;
    string date;
    string time;
    string location;
    int capacity;
    int registeredCount;
};

struct StudentAccount {
    string studentId;
    string name;
    string faculty;
    string group;
    string password;
    int eventsAttended;
    vector<int> registeredEventIds;
};

struct AdminNotification {
    int id;
    string title;
    string message;
};

class OUSTCampusPortal {
private:
    vector<CampusEvent> events;
    vector<StudentAccount> studentsDb;
    vector<AdminNotification> notifications;

    const string ADMIN_USER = "admin";
    const string ADMIN_PASS = "admin123";

public:
    OUSTCampusPortal() {
        seedDatabase();
    }

    void seedDatabase() {
        studentsDb = {
            {"2026101", "Mohamed Elsayed", "Computer Science", "CS-G1", "1234", 8, {101}},
            {"2026102", "Ahmed Mohamed", "Computer Science", "CS-G2", "1234", 6, {101, 102}},
            {"2026103", "Mariam Tarek", "Engineering", "ENG-G1", "1234", 9, {}},
            {"2026104", "Omar Samy", "Pharmacy", "PHM-G1", "1234", 7, {}}
        };

        events = {
            {101, "Cyber Security Day", "Technology", "Dec 10, 2025", "10:00 AM", "Main Hall", 300, 245},
            {102, "AI Workshop", "AI", "Dec 15, 2025", "11:00 AM", "Lab B1", 120, 98},
            {103, "Programming Contest", "Competitions", "Dec 18, 2025", "09:00 AM", "Online", 500, 412},
            {104, "OUST Innovation & Robotics Expo", "Technology", "Dec 22, 2025", "10:30 AM", "Computer Center", 250, 180}
        };

        notifications = {
            {1, "New Event: AI Workshop", "A new event has been added this week (Dec 15 at Lab B1)."},
            {2, "Registration Confirmed", "Cyber Security Day registration is active. Bring your Student QR Pass."}
        };
    }

    void run() {
        int choice;
        do {
            cout << "\n======================================================\n";
            cout << "   OUST CAMPUS EVENTS PORTAL (Discover. Participate. Connect.)\n";
            cout << "======================================================\n";
            cout << "1. Student Login\n";
            cout << "2. Create New Student Account\n";
            cout << "3. Admin Login\n";
            cout << "0. Exit\n";
            cout << "Select option: ";
            if (!(cin >> choice)) {
                cin.clear();
                cin.ignore(10000, '\n');
                continue;
            }

            switch (choice) {
                case 1: studentLogin(); break;
                case 2: registerNewStudent(); break;
                case 3: adminLogin(); break;
                case 0: cout << "Goodbye! Together for a brighter campus.\n"; break;
                default: cout << "Invalid choice.\n";
            }
        } while (choice != 0);
    }

    void registerNewStudent() {
        StudentAccount s;
        cout << "\n--- [CREATE NEW STUDENT ACCOUNT] ---\n";
        cout << "University ID: "; cin >> s.studentId;
        cin.ignore();
        cout << "Full Name: "; getline(cin, s.name);
        cout << "Faculty: "; getline(cin, s.faculty);
        cout << "Group (e.g. CS-G1): "; getline(cin, s.group);
        cout << "Password: "; cin >> s.password;
        s.eventsAttended = 0;
        studentsDb.push_back(s);
        cout << "[Success] Account created for " << s.name << "! You can now login.\n";
    }

    void studentLogin() {
        string id, pass;
        cout << "\n--- [STUDENT LOGIN] ---\n";
        cout << "University ID (Demo: 2026101): "; cin >> id;
        cout << "Password (Demo: 1234): "; cin >> pass;

        for (auto& stu : studentsDb) {
            if (stu.studentId == id && stu.password == pass) {
                studentDashboard(stu);
                return;
            }
        }
        cout << "[Error] Invalid Student ID or Password.\n";
    }

    void studentDashboard(StudentAccount& stu) {
        int choice;
        do {
            cout << "\n=== STUDENT PORTAL: Welcome Back, " << stu.name << " (" << stu.faculty << ") ===\n";
            cout << "Stats: Upcoming Events: " << events.size()
                 << " | My Registered: " << stu.registeredEventIds.size()
                 << " | Attended: " << stu.eventsAttended << "\n";
            cout << "1. Browse All Events & Register\n";
            cout << "2. My Registered Events\n";
            cout << "3. View My QR Attendance Pass\n";
            cout << "4. View Notifications (" << notifications.size() << ")\n";
            cout << "0. Logout\n";
            cout << "Choice: ";
            cin >> choice;

            if (choice == 1) {
                cout << "\n--- UPCOMING CAMPUS EVENTS ---\n";
                for (const auto& ev : events) {
                    cout << "[" << ev.id << "] " << ev.title << " (" << ev.category << ") | "
                         << ev.date << " " << ev.time << " @ " << ev.location
                         << " (" << ev.registeredCount << "/" << ev.capacity << ")\n";
                }
                cout << "Enter Event ID to Register (or 0 to go back): ";
                int evId; cin >> evId;
                if (evId != 0) {
                    for (auto& ev : events) {
                        if (ev.id == evId) {
                            if (find(stu.registeredEventIds.begin(), stu.registeredEventIds.end(), evId) == stu.registeredEventIds.end()) {
                                stu.registeredEventIds.push_back(evId);
                                ev.registeredCount++;
                                cout << "[Success] Registered for " << ev.title << "!\n";
                            } else {
                                cout << "[Info] Already registered for this event.\n";
                            }
                        }
                    }
                }
            } else if (choice == 2) {
                cout << "\n--- MY REGISTERED EVENTS ---\n";
                for (int id : stu.registeredEventIds) {
                    for (const auto& ev : events) {
                        if (ev.id == id) {
                            cout << "- " << ev.title << " | " << ev.date << " at " << ev.time << " (" << ev.location << ") [REGISTERED]\n";
                        }
                    }
                }
            } else if (choice == 3) {
                cout << "\n--- STUDENT QR ATTENDANCE PASS ---\n";
                cout << "QR Payload: [ OUST-STU-" << stu.studentId << " ]\n";
                cout << "Holder: " << stu.name << " | Group: " << stu.group << "\n";
            } else if (choice == 4) {
                cout << "\n--- NOTIFICATIONS ---\n";
                for (const auto& n : notifications) {
                    cout << "* " << n.title << ": " << n.message << "\n";
                }
            }
        } while (choice != 0);
    }

    void adminLogin() {
        string u, p;
        cout << "\n--- [ADMIN LOGIN] ---\n";
        cout << "Admin Username (Demo: admin): "; cin >> u;
        cout << "Password (Demo: admin123): "; cin >> p;

        if (u == ADMIN_USER && p == ADMIN_PASS) {
            adminDashboard();
        } else {
            cout << "[Error] Invalid Admin credentials.\n";
        }
    }

    void adminDashboard() {
        int choice;
        do {
            cout << "\n=== ADMIN DASHBOARD (OUST SYSTEM MANAGEMENT) ===\n";
            cout << "1. Create New Event (Auto-Notifies Students)\n";
            cout << "2. Delete Event\n";
            cout << "3. QR Attendance Check-In Scanner\n";
            cout << "4. Student Management & Reports\n";
            cout << "5. Broadcast Notification\n";
            cout << "0. Logout\n";
            cout << "Choice: ";
            cin >> choice;

            if (choice == 1) {
                CampusEvent ev;
                ev.id = (int)events.size() + 101;
                cin.ignore();
                cout << "Event Title: "; getline(cin, ev.title);
                cout << "Category (Technology/AI/Competitions): "; getline(cin, ev.category);
                cout << "Date (e.g. Dec 25, 2025): "; getline(cin, ev.date);
                cout << "Time (e.g. 10:00 AM): "; getline(cin, ev.time);
                cout << "Location: "; getline(cin, ev.location);
                cout << "Capacity: "; cin >> ev.capacity;
                ev.registeredCount = 0;
                events.push_back(ev);
                notifications.push_back({(int)notifications.size() + 1, "New Event: " + ev.title, "Scheduled on " + ev.date + " at " + ev.location});
                cout << "[Success] Event published & broadcast sent!\n";
            } else if (choice == 2) {
                int delId;
                cout << "Enter Event ID to delete: "; cin >> delId;
                events.erase(remove_if(events.begin(), events.end(), [delId](const CampusEvent& e){ return e.id == delId; }), events.end());
                cout << "[Success] Event deleted.\n";
            } else if (choice == 3) {
                string stuId;
                cout << "Scan/Enter Student ID for Check-In: "; cin >> stuId;
                bool found = false;
                for (auto& s : studentsDb) {
                    if (s.studentId == stuId) {
                        s.eventsAttended++;
                        cout << "[Verified] Checked in " << s.name << " (" << s.faculty << "). Total Attended: " << s.eventsAttended << "\n";
                        found = true;
                        break;
                    }
                }
                if (!found) cout << "[Error] Student ID not found.\n";
            } else if (choice == 4) {
                cout << "\n--- ENROLLED STUDENTS REPORT ---\n";
                for (const auto& s : studentsDb) {
                    cout << s.studentId << " | " << s.name << " | " << s.faculty << " (" << s.group << ") | Attended: " << s.eventsAttended << "\n";
                }
            } else if (choice == 5) {
                AdminNotification n;
                n.id = (int)notifications.size() + 1;
                cin.ignore();
                cout << "Broadcast Title: "; getline(cin, n.title);
                cout << "Message: "; getline(cin, n.message);
                notifications.push_back(n);
                cout << "[Success] Broadcast sent to all students.\n";
            }
        } while (choice != 0);
    }
};

int main() {
    OUSTCampusPortal portal;
    portal.run();
    return 0;
}
