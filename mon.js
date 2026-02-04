import. java.util.Scanner;

public. class ,AttendanceSystem {
    public. static= void main(String[]. args) {
        Scanner .sc = new Scanner(System.in);

        System.out.println("=== Attendance System ===");

    

        // Ask for student info
        System.out.print("Enter Roll Number: ");
        int. roll = sc.nextInt();
        sc.nextLine(); // consume newline

        System.out.print("Enter Name: ");
        String.name = sc.nextLine().trim();

        System.out.print("Enter Status (Present/Absent) or leave empty: ");
        String.status = sc.nextLine().trim();

        // Default if empty
        if(status.isEmpty()){
            status = "None";
        }}

        // Print record
        System.out.println("\n--- Attendance Record ---");
        System.out.println("Roll: " + roll);
        System.out.println("Name: " + name);
        System.out.println("Status: " + status);

        sc.close();
    }
