import { FirestoreDB } from "../../firebase.js";
import { algoliaClient } from "../../algolia.js";
const ALGOLIA_CATEGORIES_INDEX = "document_categories";
const GetNewCategoryPredefine = (initDetails) => {
    return {
        createdAt: new Date(),
        ...initDetails
    };
};
export const LoadTheCategories = async (
// req: Request,
req, res, next) => {
    // categories path
    // /users/keUF1mZJ9WgpObDB3J1TWIVcz2j1/documents_categories
    try {
        const collectionCategories = FirestoreDB.collection(`/users/${req.body.userId}/documents_categories`);
        const snapShotCategoriesCheck = await collectionCategories.limit(1).get();
        let becauseOfNoCategoryCollection_predefinedCategories_wereCreated = false;
        if (snapShotCategoriesCheck.empty
        // || 1 === 1 //testing
        ) {
            becauseOfNoCategoryCollection_predefinedCategories_wereCreated = true;
            // this mean no categories in the collection
            // we add custom categories
            // type no need we will use the id of the category
            const predefinedCategories = [
                {
                    icon: 'work',
                    label: 'Work',
                    // type: "work"
                },
                {
                    icon: 'finance',
                    label: 'Finance',
                    // type: "finance" 
                },
                {
                    icon: 'health',
                    label: 'Health',
                    // type: "health"
                },
                {
                    icon: 'travel',
                    label: 'Travel',
                    // type: "travel"
                },
                {
                    icon: 'home',
                    label: 'Home',
                    // type: "home"
                },
                {
                    icon: 'pet',
                    label: 'Pet',
                    // type: "pet"
                },
                {
                    icon: 'folders',
                    label: 'Folders',
                    // type: "folders"
                },
                {
                    icon: 'letter',
                    label: 'Letter',
                    // type: "letter"
                }
            ];
            for (const categoryPredefined of predefinedCategories) {
                const newDocumentCategory = await collectionCategories.add(
                /*{
                  createdAt: new Date(),
                  ...categoryPredefined
                }*/
                GetNewCategoryPredefine({
                    userId: req.body.userId,
                    ...categoryPredefined
                }));
            }
        }
        // const categories: any[] = [];
        if (req.body.sortByDateCreated === true) {
        }
        const resultsCategories = await algoliaClient.search([
            {
                // indexName: `${ALGOLIA_INDEX_NAME}`,
                indexName: `${ALGOLIA_CATEGORIES_INDEX}`,
                // query: "",
                params: {
                    query: "",
                    page: 0,
                    hitsPerPage: 20,
                    filters: ""
                },
            },
        ]);
        // if(!collectionCategories.
        const categoriesAlgolia0 = resultsCategories.results[0];
        res.status(200).json({
            success: true,
            categories: categoriesAlgolia0.hits,
            /**
             * If not categories for the collection for the categories,
             * we create predefined categories
             */
            becauseOfNoCategoryCollection_predefinedCategories_wereCreated: becauseOfNoCategoryCollection_predefinedCategories_wereCreated
        });
    }
    catch (error) {
        res.status(500).json({
            error: true,
            errorFromService: error,
            message: "Loading the categories have error"
        });
    }
};
const __AddCategoryToDocument___ = async (userId, documentId, categoryId, AddOrRemove) => {
    const docRef = FirestoreDB
        .collection(`/users/${userId}/documents`)
        .doc(documentId);
    console.log(`Adding the category to the document: ${documentId}`);
    const DocSnap = await docRef.get();
    const DocData = DocSnap.data();
    let categoriesForDoc = (DocData !== undefined ? DocData.categories : []);
    if (categoriesForDoc === undefined || categoriesForDoc === null) {
        categoriesForDoc = [];
    }
    console.log("Document categories before: ", categoriesForDoc);
    if (categoriesForDoc.indexOf(categoryId) === -1 && AddOrRemove === "add") {
        categoriesForDoc.push(categoryId);
    }
    if (categoriesForDoc.indexOf(categoryId) !== -1 && AddOrRemove === "remove") {
        categoriesForDoc.splice(categoriesForDoc.indexOf(categoryId), 1);
    }
    console.log("Documents categories after:", categoriesForDoc);
    await docRef.update({
        categories: categoriesForDoc
    });
    console.log(`document: ${DocSnap.id} categories updating is completed`);
};
export const CreateDocumentCategory = async (
// req: Request,
req, res, next) => {
    try {
        const newDocumentCategory = await FirestoreDB.collection(`/users/${req.body.userId}/documents_categories`).add(GetNewCategoryPredefine({
            userId: req.body.userId,
            ...JSON.parse(req.body.category)
        }));
        // documentsIdsChecked
        let DocumentsIdsWhereCategoryNeedToBeAdded = [];
        if (req.body.documentsIdsChecked !== undefined && req.body.documentsIdsChecked !== "" && req.body.documentsIdsChecked !== null) {
            DocumentsIdsWhereCategoryNeedToBeAdded = JSON.parse(req.body.documentsIdsChecked);
            for (const documentId of DocumentsIdsWhereCategoryNeedToBeAdded) {
                await __AddCategoryToDocument___(req.body.userId, documentId, newDocumentCategory.id, "add");
            }
        }
        res.status(200).json({
            success: true,
            message: "Category have been added",
            newCreatedDocumentCategoryId: newDocumentCategory.id,
            DocumentsIdsWhereCategoryNeedToBeAdded: DocumentsIdsWhereCategoryNeedToBeAdded
        });
    }
    catch (error) {
        res.status(500).json({
            error: true,
            errorFromServer: error,
            message: "Error Adding Category"
        });
    }
};
export const AddCategoryToDocument = async (
// req: Request,
req, res, next) => {
    try {
        await __AddCategoryToDocument___(req.body.userId, req.body.documentId, req.body.categoryId, req.body.AddOrRemove);
        console.log("Details about the category and document:", {
            userId: req.body.userId,
            documentId: req.body.documentId,
            categoryId: req.body.categoryId,
            AddOrRemove: req.body.AddOrRemove
        });
        res.status(200).json({
            categoryAddedRemoved: true,
            message: "Category is added or removed",
        });
    }
    catch (error) {
        res.status(500).json({
            error: true,
            errorServer: error,
            message: `The category with id: ${req.body.categoryId} can't be added to the document with id: ${req.body.documentId}`
        });
    }
};
//# sourceMappingURL=categories.js.map