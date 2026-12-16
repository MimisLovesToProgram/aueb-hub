# Πώς συμμετέχεις

## Χωρίς Git

Χρειάζεσαι μόνο λογαριασμό στο GitHub. Οι φόρμες φτιάχνουν το Pull Request για εσένα.

1. [Γίνε μέλος](https://github.com/teo3670/aueb-hub/issues/new?template=member.yml)
2. Αφού εγκριθεί, [πρόσθεσε project](https://github.com/teo3670/aueb-hub/issues/new?template=project.yml) ή [βάλε αγγελία](https://github.com/teo3670/aueb-hub/issues/new?template=opening.yml)

Για διόρθωση, κάνε edit στο ίδιο issue.

## Με Pull Request

1. Πάτα **Fork** πάνω δεξιά στο repo.
2. Κατέβασε το δικό σου αντίγραφο και φτιάξε ένα branch:

   ```bash
   git clone https://github.com/TO-USERNAME-SOU/aueb-hub.git
   cd aueb-hub
   git switch -c neo-melos
   ```

3. Φτιάξε το αρχείο `members/to-username-sou.yml`, με το GitHub username σου σε πεζά:

   ```yaml
   name: Το όνομά σου
   university: Πανεπιστήμιο Πατρών
   department: Πληροφορικής
   year: 1ο έτος
   skills: [Python, Figma]
   lookingFor: Ομάδα για το πρώτο μου hackathon.
   github: to-username-sou
   repos: [to-username-sou/ena-repo]
   ```

   Υποχρεωτικά είναι τα `name`, `university`, `department`, `year` και `skills`. Τα υπόλοιπα, μαζί με τα `linkedin` και `website`, είναι προαιρετικά. Ρόλο δεν δηλώνεις: όλοι ξεκινούν ως μέλη.

4. Δες πώς φαίνεται:

   ```bash
   npm install
   npm run dev
   ```

5. Στείλε το:

   ```bash
   git add members/to-username-sou.yml
   git commit -m "Νέο μέλος: to-username-sou"
   git push -u origin neo-melos
   ```

6. Άνοιξε το fork σου στο GitHub και πάτα **Compare & pull request**. Αν ο έλεγχος βγει κόκκινος, το μήνυμα λέει ποιο πεδίο θέλει διόρθωση.

## Projects, αγγελίες και events

Αντίγραψε ένα αρχείο `paradeigma-*` από τον αντίστοιχο φάκελο, άλλαξε τα στοιχεία και **σβήσε τη γραμμή `example: true`**.

- Στα `makers`, `author` και `members` βάζεις το όνομα του αρχείου του μέλους, χωρίς το `.yml`.
- Στις αγγελίες, όταν καλυφθεί μια θέση πρόσθεσε `taken: true`. Για ανανέωση άλλαξε το `posted`.
- Στα projects, το `status` είναι Ιδέα, Σε εξέλιξη, Πρώτοι χρήστες, Startup ή Ολοκληρωμένο. Με `goal: Startup` φαίνεται και η διαδρομή.
- Στα projects, γράψε ποιο πρόβλημα λύνεις, μια απόφαση που πήρες και τι θα έκανες αλλιώς.

## Κανόνες

- Βάζεις μόνο δικά σου στοιχεία. Για άλλους χρειάζεται η άδειά τους.
- Ό,τι ανεβαίνει είναι δημόσιο και μένει στο ιστορικό του Git, ακόμα κι αν διαγραφεί αργότερα.
- Για διαγραφή του προφίλ σου, άνοιξε ένα issue.
